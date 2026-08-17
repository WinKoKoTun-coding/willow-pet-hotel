import { CalendarCheck, CircleCheck, CircleX, LogOut, Mail, PawPrint } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  buildMailtoLink,
  getStoredBookings,
  updateBookingStatus,
  type BookingStatus,
  type StoredBookingInquiry,
} from "../lib/booking";
import { ADMIN_SESSION_KEY } from "./AdminLogin";

export function AdminBookings() {
  const [bookings, setBookings] = useState<StoredBookingInquiry[]>([]);

  useEffect(() => {
    const loggedIn = window.localStorage.getItem(ADMIN_SESSION_KEY) === "true";
    if (!loggedIn) {
      window.location.href = "/admin/login";
      return;
    }

    setBookings(getStoredBookings());
  }, []);

  const counts = useMemo(
    () => ({
      pending: bookings.filter((booking) => booking.status === "pending").length,
      confirmed: bookings.filter((booking) => booking.status === "confirmed").length,
      declined: bookings.filter((booking) => booking.status === "declined").length,
    }),
    [bookings],
  );

  function changeStatus(id: string, status: BookingStatus) {
    setBookings(updateBookingStatus(id, status));
  }

  function logout() {
    window.localStorage.removeItem(ADMIN_SESSION_KEY);
    window.location.href = "/admin/login";
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-topbar">
        <a className="brand-mark" href="/">
          <span className="brand-icon">
            <PawPrint size={22} aria-hidden="true" />
          </span>
          <span>Willow Admin</span>
        </a>
        <button className="button button-secondary" type="button" onClick={logout}>
          <LogOut size={18} aria-hidden="true" />
          Log Out
        </button>
      </header>

      <section className="container admin-dashboard-body">
        <div className="admin-heading">
          <div>
            <p className="eyebrow">Booking Confirmation</p>
            <h1>Review stay requests.</h1>
            <p>Confirm or decline customer booking inquiries saved from the website form.</p>
          </div>
          <a className="button button-primary" href="/">
            <CalendarCheck size={18} aria-hidden="true" />
            View Website
          </a>
        </div>

        <div className="admin-stat-grid" aria-label="Booking status summary">
          <AdminStat label="Pending" value={counts.pending} />
          <AdminStat label="Confirmed" value={counts.confirmed} />
          <AdminStat label="Declined" value={counts.declined} />
        </div>

        {bookings.length === 0 ? (
          <div className="admin-empty">
            <h2>No booking requests yet.</h2>
            <p>Submit a booking from the website first, then return here to confirm it.</p>
          </div>
        ) : (
          <div className="admin-booking-list">
            {bookings.map((booking) => (
              <article className="admin-booking-card" key={booking.id}>
                <div className="admin-booking-main">
                  <span className={`status-pill status-${booking.status}`}>{booking.status}</span>
                  <h2>
                    {booking.petName} with {booking.ownerName}
                  </h2>
                  <p>
                    {booking.petType || "Pet"} stay from {booking.startDate} to {booking.endDate}
                  </p>
                  <dl>
                    <div>
                      <dt>Request ID</dt>
                      <dd>{booking.id}</dd>
                    </div>
                    <div>
                      <dt>Email</dt>
                      <dd>{booking.email}</dd>
                    </div>
                    <div>
                      <dt>Phone</dt>
                      <dd>{booking.phone}</dd>
                    </div>
                    <div>
                      <dt>Weight</dt>
                      <dd>{booking.petWeight}</dd>
                    </div>
                    <div>
                      <dt>First-time guest</dt>
                      <dd>{booking.firstTimeGuest ? "Yes" : "No"}</dd>
                    </div>
                    <div>
                      <dt>Submitted</dt>
                      <dd>{new Date(booking.submittedAt).toLocaleString()}</dd>
                    </div>
                  </dl>
                  {booking.medicalNeeds ? (
                    <p className="admin-note">Medical needs: {booking.medicalNeeds}</p>
                  ) : null}
                  {booking.feedingNotes ? (
                    <p className="admin-note">Feeding notes: {booking.feedingNotes}</p>
                  ) : null}
                  {booking.customerMessage ? (
                    <p className="admin-customer-message">
                      Customer notification: {booking.customerMessage}
                    </p>
                  ) : null}
                </div>

                <div className="admin-card-actions" aria-label={`Actions for ${booking.id}`}>
                  <button
                    className="button button-primary"
                    type="button"
                    onClick={() => changeStatus(booking.id, "confirmed")}
                    disabled={booking.status === "confirmed"}
                  >
                    <CircleCheck size={18} aria-hidden="true" />
                    Confirm
                  </button>
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={() => changeStatus(booking.id, "declined")}
                    disabled={booking.status === "declined"}
                  >
                    <CircleX size={18} aria-hidden="true" />
                    Decline
                  </button>
                  <a className="button button-secondary" href={buildMailtoLink(booking)}>
                    <Mail size={18} aria-hidden="true" />
                    Email User
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function AdminStat({ label, value }: { label: string; value: number }) {
  return (
    <article className="admin-stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}
