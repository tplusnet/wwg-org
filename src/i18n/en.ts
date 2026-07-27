export const en = {
  meta: {
    title: "The World with God",
    description:
      "A vision for humanity that transcends culture, religion, and politics — by Hyung Ho Lee.",
  },
  nav: {
    buy: "Buy the Book",
    mission: "Mission",
    song: "Theme Song",
    shop: "Shop",
    donate: "Donate",
    campaign: "WWG Campaign",
  },
  hero: {
    eyebrow: "A Book · A Mission · A Movement",
    lines: ["One World,", "One God,", "One Humanity"],
    body: "The World with God offers universal principles for a life lived in harmony with the divine — transcending the boundaries of culture, religion, and politics.",
    author: "by Hyung Ho Lee",
    ctaBuy: "Buy the Book",
    ctaDonate: "Support the Mission",
    bookNote: "Available in 5 formats",
  },
  book: {
    heading: "Choose Your Format",
    subheading: "Available wherever you read",
    cta: "Buy Now",
    formats: [
      {
        id: "hardcover",
        label: "Hardcover",
        desc: "Beautifully bound, for your shelf.",
      },
      {
        id: "paperback",
        label: "Paperback",
        desc: "Portable, affordable, essential.",
      },
      {
        id: "ebook",
        label: "eBook (Kindle)",
        desc: "Instant access, any device.",
      },
      { id: "audiobook", label: "Audiobook", desc: "Listen on the go." },
      {
        id: "largePrint",
        label: "Large Print",
        desc: "Clear, comfortable reading.",
      },
    ],
  },
  mission: {
    eyebrow: "The Mission",
    heading: "Principles That Unite All of Humanity",
    body: "The World with God articulates a vision rooted in universal principles — transcending the divisions of religion, culture, and politics — to illuminate a path toward a world where God and humanity exist in harmony. The mission is not to proselytize, but to offer a framework for meaning, purpose, and peace that anyone, anywhere can embrace.",
    linkLabel: "Learn more at worldwithgod.org",
    linkUrl: "https://www.worldwithgod.org",
  },
  song: {
    eyebrow: "Theme Song",
    heading: "The Sound of the Mission",
    body: "Listen to the theme song that embodies the spirit of The World with God.",
    videoTitle: "The World with God — Theme Song",
  },
  swag: {
    eyebrow: "Spread the Message",
    heading: "Wear the Mission",
    body: "Carry the principles of The World with God into your daily life. Every purchase supports the mission.",
    cta: "Shop Now",
    items: [
      { id: "tee", label: "Classic Tee" },
      { id: "hoodie", label: "Hoodie" },
      { id: "mug", label: "Mug" },
      { id: "tote", label: "Tote Bag" },
      { id: "poster", label: "Art Poster" },
      { id: "cap", label: "Cap" },
    ],
  },
  donate: {
    eyebrow: "Support the Mission",
    heading: "Help Share These Principles With the World",
    body: "Your contribution helps translate the message, reach new communities, and bring the principles of The World with God to people everywhere.",
    cta: "Donate",
    note: "Processed securely via PayPal",
  },
  footer: {
    tagline: "One World. One God. One Humanity.",
    copyright: "© 2026 The World with God. All rights reserved.",
    missionLabel: "worldwithgod.org",
    buyLabel: "Buy the Book",
    campaign: "WWG Campaign",
  },
} as const;

export type Translations = typeof en;
