import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", function (req, res) {
  res.send("Book Karo API is running");
});

app.get("/api/events", function (req, res) {
  const events = db.prepare("SELECT * FROM events").all();
  res.json(events);
});

app.post("/api/events", function (req, res) {
  const { title, date, location, price } = req.body;

  if (!title || !date || !location) {
    return res.status(400).json({ error: "Title, date and location are required" });
  }

  const result = db
    .prepare("INSERT INTO events (title, date, location, price) VALUES (?, ?, ?, ?)")
    .run(title, date, location, Number(price) || 0);

  res.status(201).json({
    id: Number(result.lastInsertRowid),
    title,
    date,
    location,
    price: Number(price) || 0
  });
});

app.listen(5000, function () {
  console.log("Server running on http://localhost:5000");
});