import { describe, expect, it } from "vitest";
import {
  emptyBookingInquiry,
  getAvailabilityNote,
  getStoredBookings,
  saveBookingInquiry,
  updateBookingStatus,
  validateBooking,
} from "./booking";

describe("booking validation", () => {
  it("requires the core booking fields", () => {
    const errors = validateBooking(emptyBookingInquiry);

    expect(errors.ownerName).toBe("Please enter your name.");
    expect(errors.email).toBe("Please enter your email.");
    expect(errors.phone).toBe("Please enter your phone number.");
    expect(errors.petName).toBe("Please enter your pet's name.");
    expect(errors.petType).toBe("Please choose dog or cat.");
    expect(errors.petWeight).toBe("Please choose a weight tier.");
    expect(errors.dates).toBe("Please choose both a drop-off and collection date.");
  });

  it("rejects an invalid date range", () => {
    const errors = validateBooking({
      ...emptyBookingInquiry,
      ownerName: "Taylor",
      email: "taylor@example.com",
      phone: "555-0100",
      petName: "Maple",
      petType: "dog",
      petWeight: "10-25kg",
      startDate: "2026-09-10",
      endDate: "2026-09-09",
    });

    expect(errors.dates).toBe("Collection date must be after drop-off date.");
  });

  it("returns simulated availability notes from inquiry details", () => {
    expect(
      getAvailabilityNote({
        ...emptyBookingInquiry,
        petType: "cat",
        startDate: "2026-09-10",
        endDate: "2026-09-13",
      }),
    ).toContain("Cat cabins");
  });

  it("saves and updates booking status in local storage", () => {
    window.localStorage.clear();

    const storedBooking = saveBookingInquiry({
      ...emptyBookingInquiry,
      ownerName: "Taylor",
      email: "taylor@example.com",
      phone: "555-0100",
      petName: "Maple",
      petType: "dog",
      petWeight: "10-25kg",
      startDate: "2026-09-10",
      endDate: "2026-09-12",
    });

    expect(getStoredBookings()).toHaveLength(1);
    expect(storedBooking.status).toBe("pending");

    const updatedBookings = updateBookingStatus(storedBooking.id, "confirmed");
    expect(updatedBookings[0].status).toBe("confirmed");
  });
});
