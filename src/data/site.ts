import {
  BadgeCheck,
  Camera,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  UsersRound,
} from "lucide-react";

export const business = {
  name: "Willow Pet Hotel",
  phone: "(555) 014-7288",
  email: "hello@willowpethotel.example",
  address: "Willow Lane, Meadowbrook",
  license: "Licensed boarding facility - License number pending final business details",
  dropOff: "8:00 AM - 10:00 AM",
  collection: "4:00 PM - 6:00 PM",
  officePhone: "8:00 AM - 6:30 PM",
};

export const navLinks = [
  { label: "Routine", href: "#routine" },
  { label: "Updates", href: "#updates" },
  { label: "Rooms", href: "#accommodation" },
  { label: "Pricing", href: "#pricing" },
  { label: "Requirements", href: "#requirements" },
];

export const hero = {
  headline: "Boarding that keeps you close, even while you are away.",
  copy:
    "Daily photo updates, calm routines, and warm hands-on care for dogs and cats staying at Willow Pet Hotel.",
  image:
    "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1400&q=80",
  imageAlt: "A calm dog looking up in soft natural light.",
};

export const trustPoints = [
  { label: "Daily photo updates", icon: Camera },
  { label: "Licensed and insured", icon: ShieldCheck },
  { label: "24/7 vet access", icon: Stethoscope },
  { label: "Small staff-to-pet ratios", icon: UsersRound },
];

export const reassuranceItems = [
  { label: "Licensed boarding", detail: "Clear policies and documented routines.", icon: BadgeCheck },
  { label: "24/7 vet access", detail: "A local veterinary partner is always on call.", icon: Stethoscope },
  { label: "Fully insured", detail: "Care standards are backed by responsible coverage.", icon: ShieldCheck },
  { label: "1:8 dog ratio", detail: "Small groups keep days calm and closely supervised.", icon: HeartHandshake },
];

export const photoMessages = [
  "8:12 AM - Maple had breakfast and a sunny garden sniff.",
  "1:34 PM - Luna is settled after her midday rest. Photo attached.",
  "7:48 PM - Cooper is tucked in after evening checks.",
];
