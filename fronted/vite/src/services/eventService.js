import axios from "axios";
const API = "http://localhost:5000/events";

export async function getEvents() { const res = await axios.get(API); return res.data; }
export async function addEvent(event) { const res = await axios.post(API, event); return res.data; }
export async function updateEvent(id, updatedEvent) { const res = await axios.put(`${API}/${id}`, updatedEvent); return res.data; }
export async function deleteEvent(id) { const res = await axios.delete(`${API}/${id}`); return res.data; }
