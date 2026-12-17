import express from "express";
import cors from "cors";
import db from "./db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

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

app.post("/api/register", async function (req, res) {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email and password are required" });
  }

  if (role !== "attendee" && role !== "organizer") {
    return res.status(400).json({ error: "Role must be attendee or organizer" });
  }

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    return res.status(400).json({ error: "Email already registered" });
  }

  const hash = await bcrypt.hash(password, 10);

  const result = db
    .prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)")
    .run(name, email, hash, role);

  res.status(201).json({ id: Number(result.lastInsertRowid), name, email, role });
});

app.post("/api/login", async function (req, res) {
  const { email, password } = req.body;

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
});

app.listen(5000, function () {
  console.log("Server running on http://localhost:5000");
});