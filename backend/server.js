const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let events = [];
let bookings = [];

// --- EVENTS CRUD ---
app.get("/events", (req, res) => res.json(events));
app.post("/events", (req, res) => {
    const event = { id: Date.now(), ...req.body };
    events.push(event);
    res.json(event);
});
app.put("/events/:id", (req, res) => {
    const id = parseInt(req.params.id);
    events = events.map(e => e.id === id ? { ...e, ...req.body } : e);
    res.json(events.find(e => e.id === id));
});
app.delete("/events/:id", (req, res) => {
    const id = parseInt(req.params.id);
    events = events.filter(e => e.id !== id);
    res.json({ message: "Event deleted" });
});

// --- BOOKINGS CRUD ---
app.get("/bookings", (req, res) => res.json(bookings));
app.post("/bookings", (req, res) => {
    const booking = { id: Date.now(), ...req.body };
    bookings.push(booking);
    res.json(booking);
});
app.delete("/bookings/:id", (req, res) => {
    const id = parseInt(req.params.id);
    bookings = bookings.filter(b => b.id !== id);
    res.json({ message: "Booking cancelled" });
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
