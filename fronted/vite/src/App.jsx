import { useEffect, useState } from "react";
import { getEvents, addEvent, updateEvent, deleteEvent } from "./services/eventService";
import { getBookings, addBooking, deleteBooking } from "./services/bookingService";
import "./App.css"; // Make sure this exists

function App() {
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [userName, setUserName] = useState(""); // for booking
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEvents();
    fetchBookings();
  }, []);

  const fetchEvents = async () => {
    const data = await getEvents();
    setEvents(data);
  };

  const fetchBookings = async () => {
    const data = await getBookings();
    setBookings(data);
  };

  const handleAddEvent = async () => {
    if (!name || !date) {
      setError("All fields are required.");
      return;
    }
    setError("");
    if (selectedEventId) {
      await updateEvent(selectedEventId, { name, date });
      setSelectedEventId(null);
    } else {
      await addEvent({ name, date });
    }
    setName("");
    setDate("");
    fetchEvents();
  };

  const handleEditEvent = (event) => {
    setName(event.name);
    setDate(event.date);
    setSelectedEventId(event.id);
  };

  const handleDeleteEvent = async (id) => {
    await deleteEvent(id);
    fetchEvents();
  };

  const handleAddBooking = async (eventId) => {
    if (!userName) {
      setError("Enter your name to book.");
      return;
    }
    setError("");
    await addBooking({ eventId, user: userName });
    setUserName("");
    fetchBookings();
  };

  const handleDeleteBooking = async (id) => {
    await deleteBooking(id);
    fetchBookings();
  };

  return (
    <div className="container">
      <h1>EventMate – Event Management</h1>

      <div className="form-section">
        <h2>{selectedEventId ? "Update Event" : "Create Event"}</h2>
        <input
          type="text"
          placeholder="Event Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button onClick={handleAddEvent}>{selectedEventId ? "Update" : "Add"} Event</button>
      </div>

      <div className="events-section">
        <h2>Events</h2>
        <ul>
          {events.map((event) => (
            <li key={event.id}>
              <strong>{event.name}</strong> - {event.date}
              <button onClick={() => handleEditEvent(event)}>Edit</button>
              <button onClick={() => handleDeleteEvent(event.id)}>Delete</button>
              <div className="booking-input">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
                <button onClick={() => handleAddBooking(event.id)}>Book Ticket</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="bookings-section">
        <h2>Bookings</h2>
        <ul>
          {bookings.map((booking) => {
            const event = events.find((e) => e.id === booking.eventId);
            return (
              <li key={booking.id}>
                {booking.user} booked {event ? event.name : "Unknown Event"}
                <button onClick={() => handleDeleteBooking(booking.id)}>Cancel</button>
              </li>
            );
          })}
        </ul>
      </div>

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default App;
