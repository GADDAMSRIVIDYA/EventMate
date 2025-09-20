import axios from "axios";
const API = "http://localhost:5000/bookings";

export async function getBookings() { const res = await axios.get(API); return res.data; }
export async function addBooking(booking) { const res = await axios.post(API, booking); return res.data; }
export async function deleteBooking(id) { const res = await axios.delete(`${API}/${id}`); return res.data; }
