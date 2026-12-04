// ─────────────────────────────────────────────────────────────
// Your details. Edit this file to change your name, photo, text,
// contact links and the home page sections. Everything on the
// site that says "who you are" comes from here.
// ─────────────────────────────────────────────────────────────

// Your photo: replace src/content/images/portrait.jpg with your own
// (a portrait-shaped photo works best, e.g. 800 × 1000 px).
import portrait from "./images/portrait.jpg";

export const site = {
  name: "Your Name",
  /** Used in headings like "Who is …?" and "Read more about …" */
  firstName: "Your Name",
  // The line under your name at the top of the home page.
  tagline: "Paintings and drawings from Nairobi",
  // Used in Google results and link previews.
  description:
    "Portfolio of Your Name — original paintings, drawings and commissions from Nairobi, Kenya.",
  // Your live URL once deployed (used for the sitemap and link previews).
  url: "https://your-domain.vercel.app",
  location: "Nairobi, Kenya",

  photo: portrait,
  photoAlt: "Portrait of Your Name in the studio",

  // How many paintings turn in the home page cylinder (taken from the top of artworks.ts).
  // 6–10 looks best.
  heroCount: 10,

  // ── Contact ───────────────────────────────────────────────
  email: "hello@example.com",
  // WhatsApp number in international format: country code + number,
  // no "+", no spaces, no leading 0.  0712 345 678  →  "254712345678"
  whatsapp: "254700000000",

  // Social links, shown as icons in the top bar and footer.
  // platform must be one of: instagram, tiktok, facebook, youtube, x
  // Remove any you don't use.
  socials: [
    { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/yourhandle" },
    { platform: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@yourhandle" },
    { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/yourpage" },
  ] as Social[],

  // ── Home page ─────────────────────────────────────────────
  // The "Who is …?" section. Keep it to two short paragraphs.
  intro: [
    "I'm a painter based in Nairobi. I paint the city I live in: matatus at night, markets at noon, the colour of the soil after rain.",
    "My work moves between quick studies on paper and larger pieces on canvas, and I take on a small number of commissions each year.",
  ],

  // Optional studio / process video on the home page.
  // Paste a YouTube *embed* link, e.g. "https://www.youtube.com/embed/VIDEO_ID".
  // Leave as "" to hide the section.
  processVideo: "",

  // Quotes about your work. These are PLACEHOLDERS — replace them with real
  // words from collectors, curators or clients (with their permission), or
  // delete them all to hide the section.
  testimonials: [
    {
      quote: "Replace this with a short quote from a collector about a piece they bought.",
      name: "Collector's name",
      role: "Collector, Nairobi",
    },
    {
      quote: "Replace this with a quote from a curator, gallery or event you showed with.",
      name: "Curator's name",
      role: "Gallery or event",
    },
    {
      quote: "Replace this with a quote from a commission client about working with you.",
      name: "Client's name",
      role: "Commission client",
    },
  ],

  // A short line of yours shown in the footer. Delete the text to hide it.
  footerQuote: "Every painting starts as a small decision, and then another.",

  // ── About page ────────────────────────────────────────────
  // Each string is one paragraph.
  bio: [
    "I paint the everyday city: street corners, crowded stages, light through a window.",
    "Most pieces start as quick studies on paper, made on the spot, and some grow into larger paintings on canvas back in the studio.",
    "I'm open to commissions, collaborations and group shows.",
  ],

  // Optional exhibitions / events list on the About page. Delete entries you don't need.
  exhibitions: [
    { year: "2026", title: "Group show (placeholder)", place: "A gallery, Nairobi" },
    { year: "2025", title: "Open studio (placeholder)", place: "Your studio" },
  ],

  // ── Commissions page ──────────────────────────────────────
  commissions: {
    intro:
      "I paint a small number of commissions each year — portraits, places that matter to you, or a piece made for a particular wall.",
    steps: [
      { title: "Get in touch", text: "Message me on WhatsApp or email with what you have in mind, the size, and any photos or references." },
      { title: "Agree the details", text: "We settle the size, medium, price and timeline. A deposit secures your place in the schedule." },
      { title: "Sketch and progress", text: "I share a first sketch for your feedback, then progress photos as the painting develops." },
      { title: "Delivery", text: "Once the final payment is made, the finished piece is delivered in Nairobi or shipped to you." },
    ],
    note: "Typical turnaround is 3–6 weeks depending on size. Prices on request.",
  },
};

export type Social = {
  platform: "instagram" | "tiktok" | "facebook" | "youtube" | "x";
  label: string;
  href: string;
};

/** A WhatsApp chat link, optionally with a message already typed in. */
export function whatsappLink(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}
