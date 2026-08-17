import { Check } from "lucide-react";
import { accommodations } from "../data/accommodations";

export function AccommodationSection() {
  return (
    <section id="accommodation" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Accommodation</p>
          <h2>Comfortable rooms for different pets and temperaments.</h2>
          <p>Simple, clear room tiers make it easy to choose the right fit.</p>
        </div>

        <div className="card-grid accommodation-grid">
          {accommodations.map((room) => (
            <article key={room.name} className="room-card">
              <img src={room.image} alt={room.alt} />
              <div className="room-body">
                <p className="card-kicker">{room.petType}</p>
                <h3>{room.name}</h3>
                <p>{room.dimensions}</p>
                <strong>{room.price}</strong>
                <ul>
                  {room.details.map((detail) => (
                    <li key={detail}>
                      <Check size={17} aria-hidden="true" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
