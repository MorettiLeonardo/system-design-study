mod api;
mod db;

use std::{error::Error, path::Path};

use tokio::net::TcpListener;

// There is no login, so the server must stay reachable from this computer only.
const ADDRESS: &str = "127.0.0.1:4310";

#[tokio::main]
async fn main() -> Result<(), Box<dyn Error>> {
    std::fs::create_dir_all("data")?;
    let db = db::Db::open(Path::new("data/progress.db"))?;
    let listener = TcpListener::bind(ADDRESS)
        .await
        .map_err(|error| format!("cannot listen on {ADDRESS}: {error}"))?;

    if Path::new("dist/index.html").exists() {
        println!("Under Load is running at http://{ADDRESS}");
    } else {
        println!(
            "API running at http://{ADDRESS} (run `npm run build` to serve the site here too)"
        );
    }
    axum::serve(listener, api::router(db)).await?;
    Ok(())
}
