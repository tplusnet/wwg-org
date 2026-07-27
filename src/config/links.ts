// Sensitive values come from environment variables.
// Local dev: copy .env.example to .env.local and fill in real values.
// Production: set these in Cloudflare Pages > Settings > Environment variables.

export const bookLinks: Record<string, string> = {
  hardcover: "https://PLACEHOLDER_HARDCOVER_URL",
  paperback: "https://PLACEHOLDER_PAPERBACK_URL",
  ebook: "https://PLACEHOLDER_EBOOK_URL",
  audiobook: "https://PLACEHOLDER_AUDIOBOOK_URL",
  largePrint: "https://PLACEHOLDER_LARGE_PRINT_URL",
};

export const swagLinks: Record<string, string> = {
  tee: "https://www.threadless.com/PLACEHOLDER_TEE",
  hoodie: "https://www.threadless.com/PLACEHOLDER_HOODIE",
  mug: "https://www.threadless.com/PLACEHOLDER_MUG",
  tote: "https://www.threadless.com/PLACEHOLDER_TOTE",
  poster: "https://www.threadless.com/PLACEHOLDER_POSTER",
  cap: "https://www.threadless.com/PLACEHOLDER_CAP",
};

const paypalEmail =
  import.meta.env.PUBLIC_PAYPAL_EMAIL ?? "PAYPAL_EMAIL@example.com";

export function paypalDonateUrl(amount: number): string {
  const params = new URLSearchParams({
    business: paypalEmail,
    amount: String(amount),
    currency_code: "USD",
    item_name: "The World with God Mission Support",
  });
  return `https://www.paypal.com/donate?${params.toString()}`;
}

export const youtubeVideoId: string =
  import.meta.env.PUBLIC_YOUTUBE_ID ?? "YOUTUBE_VIDEO_ID_HERE";

export const externalLinks = {
  worldwithgod: "https://www.worldwithgod.org",
  threadless: "https://www.threadless.com",
} as const;
