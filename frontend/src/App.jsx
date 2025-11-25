import { useState, useEffect } from "react";
import Calendar from "./components/Calendar";
import EventModal from "./components/EventModal";

function App() {
  const [events, setEvents] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const fetchEvents = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/events");
      const data = await res.json();
      setEvents(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDateClick = (day) => {
    setSelectedDate(day);
    setOpenModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">Mini Google Calendar Clone</h1>
      <Calendar events={events} onDateClick={handleDateClick} />
      {openModal && (
        <EventModal
          date={selectedDate}
          close={() => setOpenModal(false)}
          refresh={fetchEvents}
        />
      )}
    </div>
  );
}

export default App;
