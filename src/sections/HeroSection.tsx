import { ArrowDown, CalendarCheck } from "lucide-react";
import { hero, trustPoints } from "../data/site";

export function HeroSection() {
  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Daily photo updates for calmer trips</p>
          <h1>{hero.headline}</h1>
          <p className="hero-lede">{hero.copy}</p>

          <div className="hero-actions" aria-label="Primary actions">
            <a className="button button-primary" href="#booking">
              <CalendarCheck size={19} aria-hidden="true" />
              Book a Stay
            </a>
            <a className="button button-secondary" href="#routine">
              <ArrowDown size={18} aria-hidden="true" />
              See the Daily Routine
            </a>
          </div>

          <ul className="trust-list" aria-label="Trust points">
            {trustPoints.map(({ label, icon: Icon }) => (
              <li key={label}>
                <Icon size={18} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-media">
          <img src={hero.image} alt={hero.imageAlt} />
          <div className="hero-note" aria-label="Sample daily update">
            <span>Today at 4:06 PM</span>
            <strong>Maple had a settled afternoon and loved her garden sniff.</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
