# MoveStudio — Online Dance Lessons

A modern, bold Next.js 14 website for online dance lessons. Booking via **Cal.com** (with Stripe prepay), styled with **Tailwind CSS**, deployable to **Vercel** in one click.

---

## Quick Start (local)

```bash
cd dance-studio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🔧 Configuration (do these before going live)

### 1. Cal.com booking link
Edit `components/BookingSection.tsx` and replace:
```ts
const CAL_LINK = 'your-username/dance-lesson'
```
with your real Cal.com event link, e.g. `sofia/salsa-60min`.

**Stripe prepay via Cal.com:**
- In your Cal.com event settings → go to **Apps** → add **Stripe**
- Set a price — that's it. Payment is collected before the booking confirms.

### 2. Instagram carousel
Edit `components/InstagramCarousel.tsx`.
For each post in the `posts` array, set `placeholder: false` and add an `embedUrl`.

To get the embed URL for a post:
1. Open the post on Instagram
2. Click **···** → **Embed**
3. Copy the `src` value from the `<iframe>` code

Then in the card's visual area, replace the placeholder `<div>` with:
```tsx
<iframe
  src="YOUR_EMBED_URL"
  className="w-full h-full"
  frameBorder={0}
  scrolling="no"
  allowTransparency
/>
```

### 3. Coach details
Edit `components/Coaches.tsx` — update names, bios, Instagram handles, and availability.

### 4. Class prices & styles
Edit `components/Classes.tsx` — update names, prices, durations, and descriptions.

---

## 🚀 Deploy to Vercel

1. Push the `dance-studio` folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo
3. Vercel auto-detects Next.js — just click **Deploy**
4. Done. Your site is live.

No environment variables needed unless you add Neon/Clerk later.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS 3 |
| Booking | Cal.com inline embed |
| Payments | Stripe (via Cal.com) |
| Fonts | Inter + Space Grotesk (Google Fonts) |
| Icons | Lucide React |
| Hosting | Vercel |

---

## Optional extras (not included, easy to add)

- **Neon** — add a Postgres DB if you need to store custom data (e.g. waitlists)
- **Clerk** — drop-in auth if you want student accounts / dashboards
- Both integrate seamlessly with Next.js + Vercel

---

## File structure

```
dance-studio/
├── app/
│   ├── layout.tsx        # Root layout, fonts, metadata
│   ├── page.tsx          # Page composition
│   └── globals.css       # Tailwind + custom CSS
├── components/
│   ├── Navbar.tsx        # Sticky nav with mobile menu
│   ├── Hero.tsx          # Full-viewport hero with parallax blobs
│   ├── Ticker.tsx        # Scrolling marquee of dance styles
│   ├── Classes.tsx       # 6-card bento grid of classes
│   ├── Coaches.tsx       # Coach cards with ratings + IG links
│   ├── BookingSection.tsx # Cal.com inline embed
│   ├── InstagramCarousel.tsx # Horizontal scroll IG carousel
│   └── Footer.tsx        # Links, CTA banner, credits
├── tailwind.config.ts
├── next.config.js
└── package.json
```
