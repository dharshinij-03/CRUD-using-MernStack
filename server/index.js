const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/bit")
  .then(() => console.log(" BIT MongoDB connected"))
  .catch(err => console.log("MongoDB Error:", err));

const Person = mongoose.model(
  "Person",
  new mongoose.Schema({
    name: String,
    age: Number,
    email: String,
    department: String,
    phone: Number,
    address: String,
    year: Number
  }),
  "students"
);

//get
app.get("/", async (_req, res) => {
  try {
    const people = await Person.find().sort({ name: 1 });
    res.json(people);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Create
app.post("/", async (req, res) => {
  try {
    const person = await Person.create({
      name: req.body.name,
      age: Number(req.body.age),
      email: req.body.email,
      department: req.body.department,
      phone: Number(req.body.phone),
      address: req.body.address,
      year: Number(req.body.year),
    });
    res.status(201).json(person);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Update
app.put("/:id", async (req, res) => {
  try {
    const updated = await Person.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        age: Number(req.body.age),
        email: req.body.email,
        department: req.body.department,
        phone: Number(req.body.phone),
        address: req.body.address,
        year: Number(req.body.year),
      },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Delete
app.delete("/:id", async (req, res) => {
  try {
    const deleted = await Person.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Start server
app.listen(4000, () =>
  console.log("Server running at http://localhost:4000")
);
