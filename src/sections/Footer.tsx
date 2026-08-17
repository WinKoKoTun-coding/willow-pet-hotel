import { Mail, MapPin, PawPrint, Phone } from "lucide-react";
import { business, navLinks } from "../data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="footer-brand" href="#top">
            <PawPrint size={24} aria-hidden="true" />
            {business.name}
          </a>
          <p>
            Calm dog and cat boarding with daily photo updates, clear routines, and warm
            hands-on care.
          </p>
        </div>
        <div>
          <h2>Visit</h2>
          <p>
            <MapPin size={18} aria-hidden="true" />
            {business.address}
          </p>
          <p>{business.license}</p>
        </div>
        <div>
          <h2>Contact</h2>
          <a href={`tel:${business.phone}`}>
            <Phone size={18} aria-hidden="true" />
            {business.phone}
          </a>
          <a href={`mailto:${business.email}`}>
            <Mail size={18} aria-hidden="true" />
            {business.email}
          </a>
        </div>
        <div>
          <h2>Hours</h2>
          <p>Drop-off: {business.dropOff}</p>
          <p>Collection: {business.collection}</p>
          <p>Office phone: {business.officePhone}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>Built for reassuring pet boarding inquiries.</span>
        <div>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
