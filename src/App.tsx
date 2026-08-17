import { AccommodationSection } from "./sections/AccommodationSection";
import { AdminBookings } from "./sections/AdminBookings";
import { AdminLogin } from "./sections/AdminLogin";
import { BookingSection } from "./sections/BookingSection";
import { Footer } from "./sections/Footer";
import { HeroSection } from "./sections/HeroSection";
import { MobileBookingBar } from "./sections/MobileBookingBar";
import { Navbar } from "./sections/Navbar";
import { PhotoUpdatesSection } from "./sections/PhotoUpdatesSection";
import { PricingSection } from "./sections/PricingSection";
import { ReassuranceStrip } from "./sections/ReassuranceStrip";
import { RequirementsSection } from "./sections/RequirementsSection";
import { ReviewsSection } from "./sections/ReviewsSection";
import { TeamSection } from "./sections/TeamSection";
import { TimelineSection } from "./sections/TimelineSection";
import { WhatToBringSection } from "./sections/WhatToBringSection";

export default function App() {
  const path = window.location.pathname;

  if (path === "/admin/login") {
    return <AdminLogin />;
  }

  if (path === "/admin/bookings" || path === "/admin") {
    return <AdminBookings />;
  }

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ReassuranceStrip />
        <TimelineSection />
        <PhotoUpdatesSection />
        <AccommodationSection />
        <PricingSection />
        <WhatToBringSection />
        <RequirementsSection />
        <TeamSection />
        <ReviewsSection />
        <BookingSection />
      </main>
      <Footer />
      <MobileBookingBar />
    </>
  );
}
