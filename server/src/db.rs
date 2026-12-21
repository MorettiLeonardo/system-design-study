use std::{
    collections::BTreeMap,
    error::Error,
    path::Path,
    sync::{Arc, Mutex, MutexGuard, PoisonError},
};

use rusqlite::Connection;

use crate::api::Answers;

// ponytail: one connection behind a lock, a pool if this ever serves more than one person
#[derive(Clone)]
pub struct Db(Arc<Mutex<Connection>>);

pub type DbError = Box<dyn Error + Send + Sync>;

impl Db {
    pub fn open(path: &Path) -> rusqlite::Result<Self> {
        let connection = Connection::open(path)?;
        connection.execute(
            "CREATE TABLE IF NOT EXISTS progress (topic TEXT PRIMARY KEY, answers TEXT NOT NULL) STRICT",
            [],
        )?;
        Ok(Self(Arc::new(Mutex::new(connection))))
    }

    pub fn save(&self, topic: &str, answers: &Answers) -> Result<(), DbError> {
        self.connection().execute(
            "INSERT INTO progress (topic, answers) VALUES (?1, ?2)
             ON CONFLICT (topic) DO UPDATE SET answers = excluded.answers",
            (topic, serde_json::to_string(answers)?),
        )?;
        Ok(())
    }

    pub fn all(&self) -> Result<BTreeMap<String, Answers>, DbError> {
        let connection = self.connection();
        let mut statement = connection.prepare("SELECT topic, answers FROM progress")?;
        let mut rows = statement.query([])?;
        let mut progress = BTreeMap::new();
        while let Some(row) = rows.next()? {
            let answers: String = row.get(1)?;
            progress.insert(row.get(0)?, serde_json::from_str(&answers)?);
        }
        Ok(progress)
    }

    // Each statement is atomic, so a panic elsewhere cannot leave the connection half-written.
    fn connection(&self) -> MutexGuard<'_, Connection> {
        self.0.lock().unwrap_or_else(PoisonError::into_inner)
    }
}
