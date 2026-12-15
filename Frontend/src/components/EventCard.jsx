function EventCard({ event }) {
    const priceText = event.price === 0 ? "Free" : "₹"  + event.price;

    return(
        <div className="event-card">
            <h3>{event.title}</h3>
          <p>Date: {event.date}</p>
          <p>Location: {event.location}</p>
          <p>Price: {priceText}</p>
           <button>Book Now</button>
        </div>
    );
}

export default EventCard;