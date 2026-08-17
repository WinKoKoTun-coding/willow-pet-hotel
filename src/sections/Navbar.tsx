import { Menu, PawPrint, Phone, X } from "lucide-react";
import { useState } from "react";
import { business, navLinks } from "../data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand-mark" href="#top" aria-label="Willow Pet Hotel home">
          <span className="brand-icon">
            <PawPrint size={22} aria-hidden="true" />
          </span>
          <span>{business.name}</span>
        </a>

        <div className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a className="phone-link" href={`tel:${business.phone}`}>
            <Phone size={17} aria-hidden="true" />
            {business.phone}
          </a>
          <a className="button button-primary nav-cta" href="#booking">
            Book a Stay
          </a>
          <button
            className="icon-button mobile-menu-button"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="mobile-menu" role="dialog" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="button button-primary" href="#booking" onClick={() => setOpen(false)}>
            Book a Stay
          </a>
        </div>
      ) : null}
    </header>
  );
}
