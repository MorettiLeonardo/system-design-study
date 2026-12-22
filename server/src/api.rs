use std::{collections::BTreeMap, sync::LazyLock};

use axum::{
    Json, Router,
    extract::{Path, State, rejection::JsonRejection},
    http::StatusCode,
    response::{IntoResponse, Response},
    routing::{any, get, put},
};
use serde::{Deserialize, Serialize};
use serde_json::json;
use tower_http::services::ServeDir;

use crate::db::{Db, DbError};

static TOPICS: LazyLock<Vec<String>> = LazyLock::new(|| {
    serde_json::from_str(include_str!("../../topics/ids.json")).unwrap_or_default()
});

/// The option picked for a question, 0 to 3.
#[derive(Clone, Copy, Debug, Deserialize, PartialEq, Serialize)]
#[serde(try_from = "u8")]
pub struct Choice(u8);

impl TryFrom<u8> for Choice {
    type Error = String;

    fn try_from(value: u8) -> Result<Self, Self::Error> {
        if value < 4 {
            Ok(Self(value))
        } else {
            Err(format!("an answer must be 0 to 3, got {value}"))
        }
    }
}

/// One entry per question of a topic. Blank means not answered yet.
pub type Answers = [Option<Choice>; 20];

#[derive(Deserialize)]
struct SaveRequest {
    answers: Answers,
}

enum ApiError {
    BadRequest(String),
    NotFound(&'static str),
    Storage(DbError),
}

impl From<DbError> for ApiError {
    fn from(error: DbError) -> Self {
        Self::Storage(error)
    }
}

impl From<JsonRejection> for ApiError {
    fn from(rejection: JsonRejection) -> Self {
        Self::BadRequest(rejection.body_text())
    }
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        let (status, message) = match self {
            Self::BadRequest(message) => (StatusCode::BAD_REQUEST, message),
            Self::NotFound(message) => (StatusCode::NOT_FOUND, message.to_owned()),
            Self::Storage(error) => {
                eprintln!("storage error: {error}");
                let message = "could not read or write the progress database".to_owned();
                (StatusCode::INTERNAL_SERVER_ERROR, message)
            }
        };
        (status, Json(json!({ "error": message }))).into_response()
    }
}

pub fn router(db: Db) -> Router {
    Router::new()
        .route("/api/progress", get(list))
        .route("/api/progress/{topic}", put(save))
        .route(
            "/api/{*rest}",
            any(async || ApiError::NotFound("no such API route")),
        )
        .nest_service("/lessons", ServeDir::new("lessons"))
        .fallback_service(ServeDir::new("dist"))
        .with_state(db)
}

async fn list(State(db): State<Db>) -> Result<Json<BTreeMap<String, Answers>>, ApiError> {
    Ok(Json(db.all()?))
}

async fn save(
    State(db): State<Db>,
    Path(topic): Path<String>,
    body: Result<Json<SaveRequest>, JsonRejection>,
) -> Result<StatusCode, ApiError> {
    if !TOPICS.contains(&topic) {
        return Err(ApiError::BadRequest(format!("unknown topic: {topic}")));
    }
    let Json(request) = body?;
    db.save(&topic, &request.answers)?;
    Ok(StatusCode::NO_CONTENT)
}

#[cfg(test)]
#[allow(clippy::unwrap_used)]
mod tests {
    use axum::{
        body::{Body, to_bytes},
        http::Request,
    };
    use serde_json::Value;
    use tower::ServiceExt;

    use super::*;

    async fn send(db: &Db, method: &str, uri: &str, body: &Value) -> (StatusCode, Value) {
        let request = Request::builder()
            .method(method)
            .uri(uri)
            .header("content-type", "application/json")
            .body(Body::from(body.to_string()))
            .unwrap();
        let response = router(db.clone()).oneshot(request).await.unwrap();
        let status = response.status();
        let bytes = to_bytes(response.into_body(), usize::MAX).await.unwrap();
        (
            status,
            serde_json::from_slice(&bytes).unwrap_or(Value::Null),
        )
    }

    fn memory() -> Db {
        Db::open(std::path::Path::new(":memory:")).unwrap()
    }

    fn answers(first: impl Into<Value>) -> Value {
        let mut answers = vec![Value::Null; 20];
        answers[0] = first.into();
        json!({ "answers": answers })
    }

    #[test]
    fn topic_list_is_compiled_in() {
        assert!(TOPICS.iter().any(|topic| topic == "caching"));
    }

    #[tokio::test]
    async fn saves_replaces_and_lists() {
        let db = memory();
        assert_eq!(
            send(&db, "GET", "/api/progress", &Value::Null).await.1,
            json!({})
        );

        for choice in [3, 0] {
            let (status, _) = send(&db, "PUT", "/api/progress/caching", &answers(choice)).await;
            assert_eq!(status, StatusCode::NO_CONTENT);
        }

        let (status, body) = send(&db, "GET", "/api/progress", &Value::Null).await;
        assert_eq!(status, StatusCode::OK);
        assert_eq!(body, json!({ "caching": answers(0)["answers"] }));
    }

    #[tokio::test]
    async fn rejects_bad_input_with_a_json_error() {
        let db = memory();
        let too_few = json!({ "answers": [0, 1] });
        let too_many = json!({ "answers": vec![0; 21] });
        for (uri, body) in [
            ("/api/progress/nope", answers(0)),
            ("/api/progress/caching", answers(4)),
            ("/api/progress/caching", answers(-1)),
            ("/api/progress/caching", answers("0")),
            ("/api/progress/caching", too_few),
            ("/api/progress/caching", too_many),
            ("/api/progress/caching", json!({})),
        ] {
            let (status, reply) = send(&db, "PUT", uri, &body).await;
            assert_eq!(status, StatusCode::BAD_REQUEST, "{uri} {body}");
            assert!(reply["error"].is_string(), "{uri} {body}");
        }
        assert_eq!(
            send(&db, "GET", "/api/progress", &Value::Null).await.1,
            json!({})
        );
        assert_eq!(
            send(&db, "GET", "/api/nope", &Value::Null).await.0,
            StatusCode::NOT_FOUND
        );
    }

    #[tokio::test]
    async fn progress_survives_reopening_the_database() {
        let path = std::env::temp_dir().join(format!("under-load-{}.db", std::process::id()));
        send(
            &Db::open(&path).unwrap(),
            "PUT",
            "/api/progress/queues",
            &answers(2),
        )
        .await;
        let (_, body) = send(
            &Db::open(&path).unwrap(),
            "GET",
            "/api/progress",
            &Value::Null,
        )
        .await;
        std::fs::remove_file(&path).unwrap();
        assert_eq!(body["queues"][0], json!(2));
    }
}
