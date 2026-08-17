export type PetType = "dog" | "cat";
export type PetWeight = "under-10kg" | "10-25kg" | "25kg-plus" | "cat" | "";

export type BookingInquiry = {
  ownerName: string;
  email: string;
  phone: string;
  petName: string;
  petType: PetType | "";
  petWeight: PetWeight;
  startDate: string;
  endDate: string;
  firstTimeGuest: boolean;
  medicalNeeds?: string;
  medicationSchedule?: string;
  feedingNotes?: string;
  comfortItemNotes?: string;
  specialInstructions?: string;
};

export type BookingStatus = "pending" | "confirmed" | "declined";

export type StoredBookingInquiry = BookingInquiry & {
  id: string;
  status: BookingStatus;
  submittedAt: string;
  statusUpdatedAt?: string;
  customerMessage?: string;
};

export type BookingErrors = Partial<Record<keyof BookingInquiry | "dates", string>>;

const BOOKING_STORAGE_KEY = "willow-booking-inquiries";

export const emptyBookingInquiry: BookingInquiry = {
  ownerName: "",
  email: "",
  phone: "",
  petName: "",
  petType: "",
  petWeight: "",
  startDate: "",
  endDate: "",
  firstTimeGuest: false,
  medicalNeeds: "",
  medicationSchedule: "",
  feedingNotes: "",
  comfortItemNotes: "",
  specialInstructions: "",
};

export function validateBooking(inquiry: BookingInquiry): BookingErrors {
  const errors: BookingErrors = {};

  if (!inquiry.ownerName.trim()) errors.ownerName = "Please enter your name.";
  if (!inquiry.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^\S+@\S+\.\S+$/.test(inquiry.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!inquiry.phone.trim()) errors.phone = "Please enter your phone number.";
  if (!inquiry.petName.trim()) errors.petName = "Please enter your pet's name.";
  if (!inquiry.petType) errors.petType = "Please choose dog or cat.";
  if (!inquiry.petWeight) errors.petWeight = "Please choose a weight tier.";

  if (!inquiry.startDate || !inquiry.endDate) {
    errors.dates = "Please choose both a drop-off and collection date.";
  } else if (new Date(inquiry.endDate) <= new Date(inquiry.startDate)) {
    errors.dates = "Collection date must be after drop-off date.";
  }

  return errors;
}

export function getAvailabilityNote(inquiry: BookingInquiry) {
  if (!inquiry.startDate || !inquiry.endDate) {
    return "Choose your stay dates to see an availability note.";
  }

  const start = new Date(inquiry.startDate);
  const end = new Date(inquiry.endDate);
  const nights = Math.max(0, Math.ceil((end.getTime() - start.getTime()) / 86400000));

  if (nights >= 10) {
    return "These dates look busy. Send the request and Willow can suggest nearby options.";
  }

  if (inquiry.petType === "cat") {
    return "Cat cabins usually have good midweek availability for these dates.";
  }

  return "A few boarding spaces look possible. Submit the inquiry and Willow will confirm.";
}

export function getStoredBookings(): StoredBookingInquiry[] {
  if (typeof window === "undefined") return [];

  try {
    const rawBookings = window.localStorage.getItem(BOOKING_STORAGE_KEY);
    if (!rawBookings) return [];

    const parsedBookings = JSON.parse(rawBookings);
    return Array.isArray(parsedBookings) ? parsedBookings : [];
  } catch {
    return [];
  }
}

export function saveBookingInquiry(inquiry: BookingInquiry): StoredBookingInquiry {
  const storedBooking: StoredBookingInquiry = {
    ...inquiry,
    id: createBookingId(),
    status: "pending",
    submittedAt: new Date().toISOString(),
  };

  const bookings = getStoredBookings();
  window.localStorage.setItem(
    BOOKING_STORAGE_KEY,
    JSON.stringify([storedBooking, ...bookings]),
  );

  return storedBooking;
}

export function updateBookingStatus(
  id: string,
  status: BookingStatus,
  customerMessage?: string,
): StoredBookingInquiry[] {
  const bookings = getStoredBookings().map((booking) =>
    booking.id === id
      ? {
          ...booking,
          status,
          statusUpdatedAt: new Date().toISOString(),
          customerMessage: customerMessage ?? buildCustomerNotification(booking, status),
        }
      : booking,
  );

  window.localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(bookings));
  return bookings;
}

export function findBookingForCustomer(id: string, email: string) {
  const normalizedId = id.trim().toUpperCase();
  const normalizedEmail = email.trim().toLowerCase();

  return getStoredBookings().find(
    (booking) =>
      booking.id.toUpperCase() === normalizedId &&
      booking.email.trim().toLowerCase() === normalizedEmail,
  );
}

export function buildCustomerNotification(
  booking: StoredBookingInquiry,
  status: BookingStatus,
) {
  if (status === "confirmed") {
    return `Good news, ${booking.ownerName}. ${booking.petName}'s stay from ${booking.startDate} to ${booking.endDate} is confirmed. Willow will contact you if anything else is needed before drop-off.`;
  }

  if (status === "declined") {
    return `Hi ${booking.ownerName}. Willow cannot confirm ${booking.petName}'s requested stay from ${booking.startDate} to ${booking.endDate}. Please contact us so we can suggest nearby dates or another option.`;
  }

  return `Hi ${booking.ownerName}. ${booking.petName}'s request is still pending. Willow will review the details and update you soon.`;
}

export function buildMailtoLink(booking: StoredBookingInquiry) {
  const subject = `Willow Pet Hotel booking ${booking.status}: ${booking.id}`;
  const body =
    booking.customerMessage ??
    buildCustomerNotification(booking, booking.status);

  return `mailto:${booking.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function createBookingId() {
  return `WB-${Date.now().toString(36).toUpperCase()}`;
}
