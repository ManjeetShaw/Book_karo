import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import EventCard from "./components/EventCard";
import SearchBar from "./components/SeacrhBar";
import AddEventForm from "./components/AddEventForm";


function App() {
  const [search, setSearch] = useState("");

  const [events, setEvents] = useState([]);

  useEffect(function () {
    fetch("http://localhost:5000/api/events")
    .then(function(res) {
      return res.json();
    })
    .then(function (data) {
      setEvents(data);
    });
  }, []);

  const results = events.filter(function (event) {
    const text = search.toLowerCase();
    return event.title.toLowerCase().includes(text) ||
           event.location.toLowerCase().includes(text);
  });

  return (
    <div>
      <Header />

      <main>
        <SearchBar value={search} onChange={setSearch}/>
        <AddEventForm onAdded={(newEvent) => setEvents([...events, newEvent])} />
        <section className="events">
          <h2>Upcoming Events</h2>

          {results.length === 0 && <p>No events found.</p>}

          {results.map(function (event) {
            return <EventCard key={event.id} event={event} />;
          })}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
