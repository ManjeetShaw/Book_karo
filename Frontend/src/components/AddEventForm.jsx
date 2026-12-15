import { useState } from "react";
function AddEventFrom({ onAdded }) {
    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("");
    const [price, setPrice] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        fetch("http://localhost:5000/api/events", {
            method: "POST",
            header: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, date, location, price })
        })
            .then(function (res) {
                return res.json();
            })

            .then(function (newEvents) {
                onAdded(newEvent);
                setTitle("");
                setDate("");
                setLocation("");
                setPrice();
            });
    }

    return (
        <form className="add-form" onsubmit={handleSubmit}>
            <h2>Create Event</h2>
            <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input placeholder="Date (e.g. 10 Apr 2027)" value={date} onChange={(e) => setDate(e.target.value)} />
            <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />   
            <input type="number" placeholder="Price (0 for free)" value={price} onChange={(e) => setPrice(e.target.value)} />         
            <button type="submit">Add Event</button>
        </form>
    );
}

export default AddEventForm;