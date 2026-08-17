import { CalendarDays, Search, Send } from "lucide-react";
import { type DateRange, DayPicker } from "react-day-picker";
import { type FormEvent, useMemo, useState } from "react";
import {
  emptyBookingInquiry,
  findBookingForCustomer,
  getAvailabilityNote,
  saveBookingInquiry,
  validateBooking,
  type BookingInquiry,
  type StoredBookingInquiry,
} from "../lib/booking";
import { formatDateForInput } from "../lib/utils";

export function BookingSection() {
  const [inquiry, setInquiry] = useState<BookingInquiry>(emptyBookingInquiry);
  const [range, setRange] = useState<DateRange | undefined>();
  const [submitted, setSubmitted] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [submittedId, setSubmittedId] = useState("");
  const [lookupId, setLookupId] = useState("");
  const [lookupEmail, setLookupEmail] = useState("");
  const [lookupResult, setLookupResult] = useState<StoredBookingInquiry | null>(null);
  const [lookupError, setLookupError] = useState("");

  const errors = useMemo(() => validateBooking(inquiry), [inquiry]);
  const availabilityNote = getAvailabilityNote(inquiry);

  function updateField<Key extends keyof BookingInquiry>(key: Key, value: BookingInquiry[Key]) {
    setSubmitted(false);
    setInquiry((current) => ({ ...current, [key]: value }));
  }

  function updateRange(nextRange: DateRange | undefined) {
    setRange(nextRange);
    setSubmitted(false);
    setInquiry((current) => ({
      ...current,
      startDate: formatDateForInput(nextRange?.from),
      endDate: formatDateForInput(nextRange?.to),
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowErrors(true);

    if (Object.keys(errors).length > 0) {
      setSubmitted(false);
      return;
    }

    const storedBooking = saveBookingInquiry(inquiry);
    setSubmittedId(storedBooking.id);
    setSubmitted(true);
  }

  function handleLookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const booking = findBookingForCustomer(lookupId, lookupEmail);
    if (!booking) {
      setLookupResult(null);
      setLookupError("No booking was found for that request ID and email.");
      return;
    }

    setLookupError("");
    setLookupResult(booking);
  }

  return (
    <section id="booking" className="section booking-section">
      <div className="container booking-grid">
        <div className="booking-copy">
          <p className="eyebrow">Booking Form</p>
          <h2>Tell Willow who is coming to stay.</h2>
          <p>
            This first version sends a clear inquiry summary and shows simulated availability
            notes. Willow confirms the real space before the booking is final.
          </p>
          <div className="availability-note">
            <CalendarDays size={22} aria-hidden="true" />
            <span>{availabilityNote}</span>
          </div>
          {inquiry.firstTimeGuest ? (
            <p className="gentle-note">
              First-time overnight guests need a successful trial day before their first stay.
            </p>
          ) : null}
          {inquiry.medicalNeeds?.trim() ? (
            <p className="gentle-note">
              Willow will confirm care instructions before accepting pets with medical needs.
            </p>
          ) : null}
        </div>

        <form className="booking-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label>
              Owner name
              <input
                value={inquiry.ownerName}
                onChange={(event) => updateField("ownerName", event.target.value)}
                aria-invalid={Boolean(showErrors && errors.ownerName)}
              />
              {showErrors && errors.ownerName ? <span>{errors.ownerName}</span> : null}
            </label>
            <label>
              Email
              <input
                type="email"
                value={inquiry.email}
                onChange={(event) => updateField("email", event.target.value)}
                aria-invalid={Boolean(showErrors && errors.email)}
              />
              {showErrors && errors.email ? <span>{errors.email}</span> : null}
            </label>
            <label>
              Phone
              <input
                value={inquiry.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                aria-invalid={Boolean(showErrors && errors.phone)}
              />
              {showErrors && errors.phone ? <span>{errors.phone}</span> : null}
            </label>
            <label>
              Pet name
              <input
                value={inquiry.petName}
                onChange={(event) => updateField("petName", event.target.value)}
                aria-invalid={Boolean(showErrors && errors.petName)}
              />
              {showErrors && errors.petName ? <span>{errors.petName}</span> : null}
            </label>
            <label>
              Pet type
              <select
                value={inquiry.petType}
                onChange={(event) => {
                  const petType = event.target.value as BookingInquiry["petType"];
                  updateField("petType", petType);
                  updateField("petWeight", petType === "cat" ? "cat" : "");
                }}
                aria-invalid={Boolean(showErrors && errors.petType)}
              >
                <option value="">Choose type</option>
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
              </select>
              {showErrors && errors.petType ? <span>{errors.petType}</span> : null}
            </label>
            <label>
              Pet weight
              <select
                value={inquiry.petWeight}
                onChange={(event) =>
                  updateField("petWeight", event.target.value as BookingInquiry["petWeight"])
                }
                aria-invalid={Boolean(showErrors && errors.petWeight)}
              >
                <option value="">Choose weight</option>
                <option value="under-10kg">Under 10kg</option>
                <option value="10-25kg">10-25kg</option>
                <option value="25kg-plus">25kg+</option>
                <option value="cat">Cat cabin</option>
              </select>
              {showErrors && errors.petWeight ? <span>{errors.petWeight}</span> : null}
            </label>
          </div>

          <fieldset className="date-fieldset">
            <legend>Stay dates</legend>
            <DayPicker mode="range" selected={range} onSelect={updateRange} />
            {showErrors && errors.dates ? <span className="field-error">{errors.dates}</span> : null}
          </fieldset>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={inquiry.firstTimeGuest}
              onChange={(event) => updateField("firstTimeGuest", event.target.checked)}
            />
            This is my pet's first time staying overnight at Willow.
          </label>

          <label>
            Medical needs
            <textarea
              value={inquiry.medicalNeeds}
              onChange={(event) => updateField("medicalNeeds", event.target.value)}
              placeholder="Medication, mobility notes, anxiety triggers, or anything Willow should review."
            />
          </label>

          <label>
            Feeding or comfort notes
            <textarea
              value={inquiry.feedingNotes}
              onChange={(event) => updateField("feedingNotes", event.target.value)}
              placeholder="Meal portions, comfort items, bedtime routines, or special instructions."
            />
          </label>

          <button className="button button-primary form-submit" type="submit">
            <Send size={18} aria-hidden="true" />
            Send Stay Request
          </button>

          {submitted ? (
            <div className="success-message" role="status">
              <strong>Thanks - Willow has your stay request.</strong>
              <p>We will reply with availability and next steps. Request ID: {submittedId}</p>
            </div>
          ) : null}
        </form>

        <form className="status-lookup-panel" onSubmit={handleLookup}>
          <div>
            <p className="eyebrow">Booking Status</p>
            <h3>Check your request notification.</h3>
            <p>Use the request ID from your booking confirmation and the same email address.</p>
          </div>
          <div className="form-grid">
            <label>
              Request ID
              <input
                value={lookupId}
                onChange={(event) => setLookupId(event.target.value)}
                placeholder="WB-..."
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={lookupEmail}
                onChange={(event) => setLookupEmail(event.target.value)}
                placeholder="you@example.com"
              />
            </label>
          </div>
          <button className="button button-secondary form-submit" type="submit">
            <Search size={18} aria-hidden="true" />
            Check Status
          </button>
          {lookupError ? <span className="field-error">{lookupError}</span> : null}
          {lookupResult ? (
            <div className={`customer-status-card status-border-${lookupResult.status}`} role="status">
              <span className={`status-pill status-${lookupResult.status}`}>
                {lookupResult.status}
              </span>
              <strong>
                {lookupResult.petName} from {lookupResult.startDate} to {lookupResult.endDate}
              </strong>
              <p>
                {lookupResult.customerMessage ??
                  "Your request is pending. Willow will review the details and update you soon."}
              </p>
              {lookupResult.statusUpdatedAt ? (
                <small>Updated {new Date(lookupResult.statusUpdatedAt).toLocaleString()}</small>
              ) : null}
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
