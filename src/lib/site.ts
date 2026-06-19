/**
 * Central brand & business configuration.
 * Update these values in one place — they flow through the entire site,
 * SEO metadata, structured data, and every call-to-action.
 */

export const site = {
  name: "Backwoodeats",
  tagline: "Starkville's Favorite Late-Night Food Spot",
  shortDescription:
    "Fresh burgers, wings, loaded fries, chicken alfredo, quesadillas, and real potato fries — served hot when most places are closed.",
  city: "Starkville",
  state: "Mississippi",
  stateAbbr: "MS",
  yearsInBusiness: 2,
  foundedYear: new Date().getFullYear() - 2,

  // Update to your live domain before deploying.
  url: "https://www.backwoodeats.com",

  phone: "333-444-5555",
  phoneHref: "tel:+13334445555",

  // Primary ordering channel. Replace the handle with the real one.
  instagramHandle: "backwoodeats",
  instagramUrl: "https://instagram.com/backwoodeats",
  // Pre-filled DM/profile link used by every "Order on Instagram" CTA.
  orderUrl: "https://ig.me/m/backwoodeats",

  hours: {
    days: "Thursday – Saturday",
    time: "8:00 PM – 2:00 AM",
    // Machine-readable for LocalBusiness schema (Thu/Fri/Sat, 20:00–02:00).
    schema: [
      { day: "Thursday", opens: "20:00", closes: "02:00" },
      { day: "Friday", opens: "20:00", closes: "02:00" },
      { day: "Saturday", opens: "20:00", closes: "02:00" },
    ],
  },

  address: {
    full: "Starkville, Mississippi 39759",
    locality: "Starkville",
    region: "MS",
    postalCode: "39759",
    country: "US",
  },

  // Starkville, MS approximate center — adjust to the exact pickup spot.
  geo: {
    latitude: 33.4504,
    longitude: -88.8184,
  },

  priceRange: "$$",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const ORDER_CTA = "Order on Instagram";
