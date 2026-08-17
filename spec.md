## 1. Goal Statement & Brand Identity

* **Core Value Proposition:** Focuses heavily on customer peace of mind by prioritizing daily photo updates to relieve owner anxiety while traveling.
* **Aesthetic & Tone:** Warm, reassuring, welcoming, and grounded. Features a color palette of soft sand (`#f9f4ea`), moss green (`#3d703e`), and a warm amber accent paw (`#e2722b`).
* **Typography:** Utilizes **Nunito** (rounded, friendly display font for headers and prices) paired with **Inter** (clean, highly readable body copy).

---

## 2. Technical Stack & Dependencies

* **Core Framework:** React + Vite + TypeScript.
* **Styling & UI Components:** Tailwind CSS, `shadcn/ui`, and `lucide-react` for icons.
* **Animation Engine:** Framer Motion (`motion/react` v12.0.0+) utilizing spring-based easing for soft, organic movements.
* **Form & Utilities:** `react-day-picker` for booking dates, alongside utility helpers like `clsx` and `tailwind-merge`.

---

## 3. Design System & Theming

* **CSS Custom Properties (Variables):**
  * Background set to a soft sandy tone (`hsl(40, 36%, 96%)`).
  * Primary elements use moss green (`hsl(120, 30%, 34%)`).
  * Cards use a slightly deeper sand tone (`hsl(40, 38%, 92%)`) for subtle structural depth.
* **Responsive Scaling:** Typography adapts fluidly (e.g., H1 clamps between 36px and 66px with tight letter-spacing).

---

## 4. Visual Effects & Animations

* **Effect 1 (Daily Routine Timeline):** A vertical scroll-linked timeline where the connecting progress line grows downwards via `scaleY` tied to `useScroll` progress, while timeline entries slide into view horizontally (`x: -14 -> 0`).
* **Effect 2 (Photo Update Mockup):** A 3-degree tilted phone frame showcasing staggered message bubble animations (`0.4s` apart) to visually sell the daily update feature without lengthy text blocks.
* **Micro-interactions:** Accommodation cards lift by `-4px` on hover with a 1px amber border; checklist check icons pop sequentially.

---

## 5. Page Layout & Component Breakdown (13 Sections)

1. **Navbar:** Sticky 74px bar with paw-mark wordmark, centered links, phone number, and a moss-green `Book a Stay` CTA.
2. **Hero Section:** Split layout (text left, unstaged natural photo right) featuring trust points and a reassuring H1 headline.
3. **Reassurance Strip:** High-visibility banner highlighting licensing, 24/7 vet access, insurance, and strict staff-to-dog ratios.
4. **A Day at Willow:** The emotional centerpiece housing the interactive routine timeline from 07:00 morning checks to 21:00 lights out.
5. **Photo Updates:** Split showcase featuring the phone mockup and real sample message snippets.
6. **Accommodation:** Clear tiers (Standard Kennel, Deluxe Suite, Cat Cabin) detailing dimensions, heating, and bedding options.
7. **Pricing Table:** Transparent matrix mapping rates across dog weight tiers and stay lengths, plus multi-dog discounts and transparent peak-season notices.
8. **What to Bring:** Practical checklist covering food portions, medications, comfort items, and vaccination cards.
9. **Requirements:** Strict safety policies regarding vaccinations, flea/worm treatment, mandatory trial days for first-timers, and neutering rules.
10. **Meet the Team:** Staff profiles detailing years of experience and favorite dog types to build personal trust.
11. **Reviews:** Social proof highlighting specific pets, lengths of stay, and real emotional testimonials.
12. **Booking Form:** Captures dates, pet weight, medical needs, and first-time status with live availability notes.
13. **Footer:** Deep moss layout containing business details, exact drop-off/collection hours, and licensing information.

---

## 6. Responsive Design Strategy

* **Mobile (<768px):** Adapts with a hamburger menu, stacked image-above-text layouts, a 36px clamped H1, single-column accommodations, stacked pricing rows, and a sticky pinned `Book a Stay` bottom bar.
* **Tablet:** Retains the hero split layout while shifting accommodation and team cards into balanced 3-column grids.
* **Desktop:** Enforces a maximum content container width of 1140px with generous padding (`px-16`, `py-22`).

---

## 7. Test Cases for This Project

### 7.1 Layout & Content Tests

* **TC-001 Navbar renders correctly:** Verify the sticky 74px navbar displays the paw-mark wordmark, centered navigation links, phone number, and `Book a Stay` CTA.
* **TC-002 Hero content is visible:** Verify the hero section displays the reassurance-focused H1, trust points, CTA, and natural pet-hotel image without text overlap.
* **TC-003 All 13 page sections render:** Verify Navbar, Hero, Reassurance Strip, A Day at Willow, Photo Updates, Accommodation, Pricing Table, What to Bring, Requirements, Meet the Team, Reviews, Booking Form, and Footer are present in order.
* **TC-004 Brand colors are applied:** Verify soft sand background, moss green primary elements, deeper sand cards, and amber accent details match the design tokens.
* **TC-005 Typography loads correctly:** Verify Nunito is used for headers/prices and Inter is used for body copy.

### 7.2 Responsive Design Tests

* **TC-006 Mobile navigation:** At widths below 768px, verify the desktop nav collapses into a hamburger menu and can open/close reliably.
* **TC-007 Mobile layout stacking:** Verify mobile sections stack cleanly, with hero media and text arranged vertically and no overlapping text or controls.
* **TC-008 Sticky mobile booking bar:** Verify the pinned `Book a Stay` bottom bar appears on mobile and does not cover important form fields or footer content.
* **TC-009 Tablet grid behavior:** Verify accommodation and team cards display as balanced 3-column grids on tablet-sized screens where space allows.
* **TC-010 Desktop container width:** Verify desktop content respects the 1140px maximum container width with generous horizontal and vertical spacing.

### 7.3 Animation & Interaction Tests

* **TC-011 Timeline scroll progress:** Verify the Daily Routine timeline progress line grows vertically as the user scrolls through the section.
* **TC-012 Timeline entry reveal:** Verify timeline entries slide from `x: -14` to `x: 0` and fade in smoothly when entering the viewport.
* **TC-013 Photo update mockup bubbles:** Verify message bubbles in the tilted phone mockup animate in a staggered sequence about `0.4s` apart.
* **TC-014 Accommodation hover state:** Verify accommodation cards lift by `-4px` and show a 1px amber border on hover.
* **TC-015 Checklist icon animation:** Verify checklist check icons pop in sequentially without causing layout shift.

### 7.4 Booking Form Tests

* **TC-016 Required booking fields:** Verify the booking form captures stay dates, pet weight, medical needs, and first-time guest status.
* **TC-017 Date picker behavior:** Verify users can select valid booking dates using `react-day-picker`, and invalid or missing dates show helpful validation.
* **TC-018 First-time guest note:** Verify selecting first-time guest status displays the mandatory trial-day requirement.
* **TC-019 Medical needs handling:** Verify entering medical needs keeps the details visible in the form summary or submission state.
* **TC-020 Live availability note:** Verify availability notes update when booking dates or pet details change.

### 7.5 Accessibility & Quality Tests

* **TC-021 Keyboard navigation:** Verify all links, buttons, hamburger controls, date picker controls, and form fields are reachable and usable by keyboard.
* **TC-022 Focus states:** Verify interactive elements have visible focus styles that meet contrast expectations.
* **TC-023 Image alt text:** Verify all meaningful pet, team, and accommodation images include descriptive alt text.
* **TC-024 Reduced motion support:** Verify animations are reduced or disabled when the user has `prefers-reduced-motion` enabled.
* **TC-025 Color contrast:** Verify text and CTA contrast passes WCAG AA guidelines across sand, moss, amber, and card backgrounds.

### 7.6 Suggested Automated Test Coverage

* **Unit/component tests:** Use Vitest and React Testing Library for navbar, booking form validation, pricing table rendering, checklist rendering, and responsive menu state.
* **End-to-end tests:** Use Playwright to verify the full landing page, mobile menu, booking form flow, timeline visibility, and responsive layouts at mobile, tablet, and desktop widths.
* **Visual regression tests:** Capture snapshots for hero, accommodation cards, pricing table, booking form, and footer to prevent unintended layout or theme changes.

---

## 8. User Stories

* **US-001 Peace of mind:** As a traveling pet owner, I want to see how Willow keeps me updated each day so I feel confident leaving my pet there.
* **US-002 Trust and safety:** As a first-time visitor, I want to quickly understand licensing, vet access, insurance, and staff ratios so I can judge whether the facility is safe.
* **US-003 Daily routine:** As a pet owner, I want to see the structure of a normal day so I know my pet will receive care, rest, meals, and attention.
* **US-004 Accommodation choice:** As a customer, I want to compare kennel, suite, and cat cabin options so I can choose the right stay type.
* **US-005 Transparent pricing:** As a customer, I want clear rates and discount information so I can estimate cost before contacting the business.
* **US-006 Booking inquiry:** As a customer, I want to submit dates and pet details so Willow can respond with availability and next steps.
* **US-007 Mobile booking:** As a mobile user, I want the booking action to stay easy to reach so I can inquire without hunting through the page.

---

## 9. Acceptance Criteria

* **AC-001 Navbar:** The navbar remains sticky, keeps the brand visible, supports smooth section navigation, and provides a clear `Book a Stay` CTA.
* **AC-002 Hero:** The first viewport communicates reassurance, daily photo updates, and the Willow brand without requiring the user to scroll.
* **AC-003 Reassurance Strip:** Licensing, vet access, insurance, and staff ratio details are visible as high-trust proof points.
* **AC-004 Daily Timeline:** Routine entries from 07:00 to 21:00 render in chronological order and animate as the user scrolls.
* **AC-005 Photo Updates:** The phone mockup clearly shows daily message/photo updates through staggered visual bubbles.
* **AC-006 Accommodation:** Each accommodation tier includes name, pet type, dimensions, heating, bedding, and key benefits.
* **AC-007 Pricing:** Pricing is readable on mobile and desktop, includes dog weight tiers, stay length differences, multi-dog discounts, and peak-season notes.
* **AC-008 What to Bring:** The checklist covers food portions, medication, comfort items, vaccination cards, and special instructions.
* **AC-009 Requirements:** Vaccination, flea/worm treatment, trial day, and neutering rules are easy to find before booking.
* **AC-010 Team:** Staff profiles include name, role, years of experience, and a trust-building personal detail.
* **AC-011 Reviews:** Reviews mention specific pets, stay lengths, and owner emotions to reinforce credibility.
* **AC-012 Booking Form:** The form validates required details, shows helpful errors, and displays a success state after submission.
* **AC-013 Footer:** Footer includes business name, phone, email, address, opening hours, drop-off/collection hours, and licensing information.
* **AC-014 Responsive:** No section has overlapping text, clipped controls, horizontal scrolling, or unreadable tables across mobile, tablet, and desktop.
* **AC-015 Accessibility:** The page supports keyboard use, semantic headings, labeled form fields, reduced motion, and WCAG AA color contrast.

---

## 10. Content Requirements

* **Hero headline:** `Boarding that keeps you close, even while you are away.`
* **Hero supporting copy:** `Daily photo updates, calm routines, and warm hands-on care for dogs and cats staying at Willow Pet Hotel.`
* **Primary CTA:** `Book a Stay`
* **Secondary CTA:** `See the Daily Routine`
* **Trust points:** `Daily photo updates`, `Licensed and insured`, `24/7 vet access`, `Small staff-to-pet ratios`
* **Sample phone messages:**
  * `8:12 AM - Maple had breakfast and a sunny garden sniff.`
  * `1:34 PM - Luna is settled after her midday rest. Photo attached.`
  * `7:48 PM - Cooper is tucked in after evening checks.`
* **Sample team members:**
  * `Emma Hart - Hotel Manager - 12 years experience - Best with nervous first-timers.`
  * `Noah Price - Senior Animal Care Assistant - 8 years experience - Loves high-energy working dogs.`
  * `Maya Bell - Cat Care Lead - 6 years experience - Expert at calm, quiet introductions.`
* **Sample reviews:**
  * `Willow sent photos every day, and it changed the whole trip for us. Milo stayed for 9 nights and came home relaxed.`
  * `Our cat Poppy usually hides after boarding, but she settled quickly here. The updates were kind and specific.`
  * `The trial day made us feel prepared. Bruno knew the team before his longer stay, which helped so much.`
* **Business details placeholders:**
  * Phone: `(555) 014-7288`
  * Email: `hello@willowpethotel.example`
  * Address: `Willow Lane, Meadowbrook`
  * License: `Licensed boarding facility - License number pending final business details`
* **Hours placeholders:**
  * Drop-off: `8:00 AM - 10:00 AM`
  * Collection: `4:00 PM - 6:00 PM`
  * Office phone: `8:00 AM - 6:30 PM`

---

## 11. Booking Form Behavior

* **Required fields:** Owner name, email, phone, pet name, pet type, pet weight, start date, end date, and first-time guest status.
* **Optional fields:** Medical needs, medication schedule, feeding notes, comfort item notes, and special handling instructions.
* **Validation behavior:** Required missing fields show inline messages. End date must be after start date. Email must use a valid email format. Phone must not be empty.
* **First-time guest behavior:** If the user selects first-time guest, show a note explaining that a trial day is required before the first overnight stay.
* **Medical needs behavior:** If medical needs are entered, show a calm note that Willow will confirm care instructions before accepting the booking.
* **Availability behavior:** In this version, availability is simulated on the client and shown as a helpful note, not a real inventory check.
* **Submit behavior:** After successful submission, save the inquiry to browser local storage as a `pending` booking and show a confirmation message: `Thanks - Willow has your stay request. We will reply with availability and next steps.`
* **Failure behavior:** If submission fails in a future backend version, keep the form data in place and show a clear retry message.

---

## 12. Booking Data Model

```ts
type BookingInquiry = {
  ownerName: string;
  email: string;
  phone: string;
  petName: string;
  petType: "dog" | "cat";
  petWeight: "under-10kg" | "10-25kg" | "25kg-plus" | "cat";
  startDate: string;
  endDate: string;
  firstTimeGuest: boolean;
  medicalNeeds?: string;
  medicationSchedule?: string;
  feedingNotes?: string;
  comfortItemNotes?: string;
  specialInstructions?: string;
};

type StoredBookingInquiry = BookingInquiry & {
  id: string;
  status: "pending" | "confirmed" | "declined";
  submittedAt: string;
  statusUpdatedAt?: string;
};
```

---

## 13. Empty, Loading, and Error States

* **Images loading:** Show stable image containers with warm neutral placeholders to prevent layout shift.
* **Image unavailable:** Show a soft sand placeholder with descriptive alt text and no broken image icon.
* **Missing booking dates:** Show `Please choose both a drop-off and collection date.`
* **Invalid date range:** Show `Collection date must be after drop-off date.`
* **No simulated availability:** Show `These dates look busy. Send the request and Willow can suggest nearby options.`
* **Form submit success:** Show a visible success message and keep a short summary of the inquiry.
* **Form submit error:** Show `Something went wrong while sending your request. Please try again or call us.`
* **Pricing unavailable:** Show `Please call for the latest rate for this stay type.`

---

## 14. Suggested Project File Structure

```txt
src/
  assets/
    photos/
  components/
    ui/
    layout/
    shared/
  data/
    accommodations.ts
    pricing.ts
    reviews.ts
    team.ts
    timeline.ts
  lib/
    booking.ts
    utils.ts
  sections/
    AccommodationSection.tsx
    BookingSection.tsx
    Footer.tsx
    HeroSection.tsx
    PhotoUpdatesSection.tsx
    PricingSection.tsx
    ReassuranceStrip.tsx
    RequirementsSection.tsx
    ReviewsSection.tsx
    TeamSection.tsx
    TimelineSection.tsx
    WhatToBringSection.tsx
  styles/
    globals.css
  App.tsx
  main.tsx
```

---

## 15. Accessibility Requirements

* Use one `h1` on the page and logical heading order after it.
* Give every form input a visible label and helpful error text.
* Use semantic `button`, `nav`, `main`, `section`, `table`, and `footer` elements where appropriate.
* Ensure all icon-only buttons have accessible names.
* Ensure the mobile menu traps focus while open and returns focus to the menu button when closed.
* Provide descriptive alt text for meaningful images and empty alt text for decorative images.
* Support `prefers-reduced-motion` by reducing scroll-linked and staggered animations.
* Ensure color contrast meets WCAG AA for text, buttons, links, and focus states.

---

## 16. SEO & Metadata

* **Page title:** `Willow Pet Hotel - Calm Dog and Cat Boarding with Daily Photo Updates`
* **Meta description:** `Warm, licensed dog and cat boarding with daily photo updates, calm routines, clear pricing, and reassuring care while you travel.`
* **Local keywords:** `pet hotel`, `dog boarding`, `cat boarding`, `kennels`, `daily pet photo updates`, `licensed pet boarding`
* **Open Graph title:** `Willow Pet Hotel`
* **Open Graph description:** `Boarding that keeps you close, even while you are away.`
* **Open Graph image:** Use a natural, well-lit pet hotel or calm boarding photo.
* **Structured data idea:** Add LocalBusiness or PetStore schema later when real address, phone, hours, and license details are finalized.

---

## 17. Content Source Strategy

* Store repeatable content in `src/data` files rather than hardcoding large arrays inside section components.
* Keep accommodations, pricing, team profiles, reviews, timeline items, and checklist items as typed data.
* Keep one-off marketing copy inside the related section component unless it becomes reused.
* Keep business details in one shared data object so the navbar, booking form, and footer stay consistent.

---

## 18. Non-Goals for Version 1

* No real payment processing.
* No production-grade admin authentication.
* No real kennel inventory system.
* No backend booking database.
* No user accounts.
* No automated email or SMS sending.
* No live map integration unless added later.

---

## 18.1 Demo Admin Route

* **Admin login route:** `/admin/login`
* **Admin bookings route:** `/admin/bookings`
* **Demo credentials:** `admin@willow.local` / `willow123`
* **Storage:** Booking requests are stored in browser local storage for this prototype.
* **Admin actions:** Admin can review pending bookings and mark each request as `confirmed` or `declined`.
* **Important limitation:** Confirmation is local to the same browser and device. It does not email customers, sync across devices, or persist to a real backend.

---

## 19. Performance Targets

* Target Lighthouse scores of 90+ for Performance, Accessibility, Best Practices, and SEO.
* Use optimized responsive images and lazy-load below-fold media.
* Keep animation smooth on mid-range mobile devices.
* Avoid layout shift by giving images, cards, pricing tables, and phone mockups stable dimensions.
* Keep JavaScript lightweight by splitting content into simple components and avoiding unnecessary client-side complexity.

---

## 20. Launch Checklist

* Confirm all placeholder business details are replaced with real information.
* Verify all links and CTAs scroll to the correct sections.
* Test booking form validation and success state.
* Test mobile, tablet, and desktop layouts.
* Run accessibility checks for keyboard navigation, labels, focus states, and contrast.
* Check reduced-motion behavior.
* Compress and verify all images.
* Add favicon and social preview image.
* Confirm metadata and page title.
* Run unit, end-to-end, and visual checks before launch.

---

## 21. Step-by-Step Implementation Plan

1. **Initialize the app:** Create the React + Vite + TypeScript project, install Tailwind CSS, shadcn/ui setup, lucide-react, Framer Motion, react-day-picker, clsx, and tailwind-merge.
2. **Set up design tokens:** Add global CSS variables for sand, moss, amber, cards, text, borders, and focus states. Configure Nunito and Inter.
3. **Create project structure:** Add `components`, `sections`, `data`, `lib`, `assets`, and `styles` folders following the structure in Section 14.
4. **Build shared layout pieces:** Implement container, section heading, CTA button styles, card styles, and responsive utility patterns.
5. **Create content data files:** Add typed data for accommodations, pricing, timeline, reviews, team, requirements, and business details.
6. **Build the navbar:** Add sticky desktop navigation, mobile hamburger menu, phone number, wordmark, and `Book a Stay` CTA.
7. **Build the hero:** Add the reassurance headline, trust points, CTA group, and natural hero image with stable responsive sizing.
8. **Build trust sections:** Implement Reassurance Strip, Requirements, and What to Bring using icon-supported compact content.
9. **Build the daily timeline:** Implement the scroll-linked progress line and timeline item reveal animations with reduced-motion support.
10. **Build photo updates:** Create the tilted phone mockup and staggered message bubble animation.
11. **Build accommodation and pricing:** Add responsive accommodation cards and a mobile-friendly pricing table.
12. **Build team and reviews:** Add profile cards and testimonial cards using specific trust-building copy.
13. **Build booking form:** Implement date picker, form state, validation, simulated availability notes, first-time guest notes, and success state.
14. **Build the footer:** Add business details, hours, licensing information, and repeated contact paths.
15. **Add mobile sticky booking bar:** Show it below 768px and ensure it does not cover important content.
16. **Add accessibility polish:** Verify labels, semantic structure, focus states, keyboard behavior, alt text, and reduced-motion handling.
17. **Add tests:** Write component tests for core sections and form validation, then Playwright tests for page flow and responsive behavior.
18. **Run visual QA:** Check desktop, tablet, and mobile screenshots for overlap, spacing, readable tables, image framing, and animation behavior.
19. **Optimize performance:** Compress images, lazy-load below-fold media, stabilize layout dimensions, and remove unused code.
20. **Final launch review:** Replace placeholders, confirm metadata, run final tests, and prepare the project for deployment.
