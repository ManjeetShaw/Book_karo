import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("bookkaro.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    location TEXT NOT NULL,
    price INTEGER NOT NULL DEFAULT 0
    )
    `);

    const row = db.prepare("SELECT COUNT(*) AS count FROM events").get();
    if (row.count === 0) {
  const insert = db.prepare(
    "INSERT INTO events (title, date, location, price) VALUES (?, ?, ?, ?)"
  );
  insert.run("Music Festival", "20 Jan 2027", "Kolkata", 500);
  insert.run("Tech Meetup", "5 Feb 2027", "Bangalore", 0);
  insert.run("Food Carnival", "14 Mar 2027", "Mumbai", 250);
}

export default db;