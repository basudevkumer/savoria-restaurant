import type { NavLink, OpeningHour, CategoryInfo, WhyChooseUsItem } from "@/types";

export const SITE_CONFIG = {
  name: "Savoria",
  tagline: "Fine Dining Experience",
  description:
    "Where every meal is a journey of flavors, crafted with passion and served with love. Experience culinary excellence in an atmosphere of warmth and elegance.",
  phone: "+1 (555) 234-5678",
  email: "hello@savoria.com",
  address: "48 Gourmet Boulevard, Manhattan, New York, NY 10001",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878459418!3d40.74076737932881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1635000000000!5m2!1sen!2s",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    tiktok: "https://tiktok.com",
  },
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reservation", href: "/reservation" },
  { label: "Contact", href: "/contact" },
];

export const OPENING_HOURS: OpeningHour[] = [
  { day: "Monday", hours: "11:00 AM – 10:00 PM", isOpen: true },
  { day: "Tuesday", hours: "11:00 AM – 10:00 PM", isOpen: true },
  { day: "Wednesday", hours: "11:00 AM – 10:00 PM", isOpen: true },
  { day: "Thursday", hours: "11:00 AM – 11:00 PM", isOpen: true },
  { day: "Friday", hours: "11:00 AM – 12:00 AM", isOpen: true },
  { day: "Saturday", hours: "10:00 AM – 12:00 AM", isOpen: true },
  { day: "Sunday", hours: "10:00 AM – 9:00 PM", isOpen: true },
];

export const MENU_CATEGORIES: CategoryInfo[] = [
  { id: "starters", label: "Starters", icon: "🥗", description: "Light bites to begin" },
  { id: "mains", label: "Main Course", icon: "🍽️", description: "Hearty centerpieces" },
  { id: "pasta", label: "Pasta", icon: "🍝", description: "Italian classics" },
  { id: "grills", label: "Grills", icon: "🥩", description: "Fire-kissed perfection" },
  { id: "seafood", label: "Seafood", icon: "🦞", description: "Ocean fresh daily" },
  { id: "desserts", label: "Desserts", icon: "🍮", description: "Sweet finales" },
  { id: "drinks", label: "Beverages", icon: "🍷", description: "Crafted drinks" },
  { id: "specials", label: "Chef's Specials", icon: "⭐", description: "Seasonal creations" },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "1",
    icon: "🌿",
    title: "Farm Fresh Ingredients",
    description:
      "We source only the finest seasonal ingredients directly from local farms and trusted suppliers, ensuring peak freshness in every dish.",
  },
  {
    id: "2",
    icon: "👨‍🍳",
    title: "Master Chefs",
    description:
      "Our team of award-winning chefs brings decades of culinary expertise from Michelin-starred kitchens around the world.",
  },
  {
    id: "3",
    icon: "⚡",
    title: "Swift Service",
    description:
      "We respect your time. Our streamlined service ensures your food arrives perfectly timed, hot, and beautifully presented.",
  },
  {
    id: "4",
    icon: "💎",
    title: "Premium Value",
    description:
      "Fine dining shouldn't break the bank. We offer an extraordinary culinary experience at prices that represent exceptional value.",
  },
];

export const RESERVATION_TIMES = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
  "9:00 PM", "9:30 PM",
];

export const OCCASIONS = [
  "Birthday Celebration",
  "Anniversary Dinner",
  "Business Lunch",
  "Date Night",
  "Family Gathering",
  "Special Event",
  "Other",
];

export const PRICE_RANGE = {
  min: 0,
  max: 100,
};
