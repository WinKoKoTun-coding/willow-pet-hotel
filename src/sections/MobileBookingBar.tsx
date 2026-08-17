import { CalendarCheck } from "lucide-react";

export function MobileBookingBar() {
  return (
    <a className="mobile-booking-bar" href="#booking">
      <CalendarCheck size={19} aria-hidden="true" />
      Book a Stay
    </a>
  );
}
