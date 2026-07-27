# The World with God

Market website for *The World with God* by Hyung Ho Lee. Available in English, Korean, and Spanish.

## Development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build → dist/
npm run preview    # preview dist/ locally
```

## Before Launch

Update all placeholder values in `src/config/links.ts`:

```ts
bookLinks      // 5 purchase URLs (hardcover, paperback, ebook, audiobook, large print)
swagLinks      // 6 Threadless.com product URLs
paypalEmail    // PayPal account email for donation links
youtubeVideoId // YouTube video ID for theme song embed
```

Add real images:
- `public/images/book-cover.jpg` — replace CSS placeholder in `Hero.astro`
- `public/images/swag/{tee,hoodie,mug,tote,poster,cap}.jpg`

## Deploy to Cloudflare Pages

### Option A — Git integration (recommended)

1. Push repo to GitHub or GitLab
2. Go to [Cloudflare Pages](https://pages.cloudflare.com) → Create application → Pages → Connect to Git
3. Select your repo and set:

   | Setting | Value |
   |---|---|
   | Framework preset | Astro |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

4. Under **Environment Variables**, add:

   | Variable | Value |
   |---|---|
   | `NODE_VERSION` | `24.18` |

5. Click **Save and Deploy**. Every push to main auto-deploys.

### Option B — CLI (manual)

```bash
npm run build
npx wrangler pages deploy dist --project-name wwg-org
```

First run will prompt to create the project. Subsequent runs deploy to the same project.

## Languages

| URL | Language |
|---|---|
| `/en/` | English |
| `/ko/` | Korean |
| `/es/` | Spanish |

Translations live in `src/i18n/{en,ko,es}.ts`.
