# Performance Report — mrcstreetvisuals

Measured on a production build (`next build && next start`), 27 Dec 2026.
All original photographs in `public/images` are untouched; the site's visual design is unchanged.

## 1. What was slowing the site down

1. **Image optimization was switched off.** `next.config.mjs` had `images.unoptimized: true`, which
   disables the Next.js image optimizer entirely. Every `<Image>` shipped the untouched original file
   (many are 4000–6400 px wide, 1–3.4 MB each) with no `srcset`, no resizing and no AVIF/WebP.
2. **Every page was client-rendered.** `components/client-layout.tsx` wrapped `{children}` in
   `<Suspense>` together with a tracker that used `useSearchParams`. The prerendered HTML for `/`,
   `/shop` and `/frame-collective` was a ~10 KB `Loading...` shell — text, layout and images only
   appeared after JavaScript downloaded and ran. That is the single biggest LCP/FCP hit.
3. **The hero slider fought the browser.** It created three `new window.Image()` preloads of the raw
   originals (duplicate requests), rendered all 12 slides at once, and rendered a spinner until three
   images finished decoding.
4. **Wrong or missing `sizes`.** The full-screen hero told the browser its slot was `33vw`; the package
   grid had no tablet breakpoint; the about portrait had no `sizes` at all (defaults to `100vw`).
5. **`priority` on below-the-fold images** (portfolio cards, about portrait, footer logo, Instagram
   widget) competed with the real LCP image.
6. **Smaller leaks:** preconnects to Google Fonts although `next/font` self-hosts the fonts; a 1.4 MB
   PNG served as the iOS home-screen icon; one package image pointed at a non-existent path.

## 2. What changed

| Area | Change |
| --- | --- |
| `next.config.mjs` | Enabled the image optimizer; AVIF + WebP; device widths 360–2560; 30-day `minimumCacheTTL`; remote patterns narrowed to the Vercel Blob host; removed deprecated `swcMinify`; added `X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`. Static media keeps `Cache-Control: public, max-age=31536000, immutable`. |
| `components/client-layout.tsx` | Removed the dead gtag tracker (no Google Analytics script is loaded anywhere) and the Suspense boundary around the page content, so pages are prerendered again. |
| `components/image-slider.tsx` | Removed the manual raw-image preloader and the spinner gate; slides mount progressively (only the current slide + next one, then visited slides); first slide is `priority` + `fetchPriority="high"`; full-screen `sizes="100vw"`; hero quality 72. |
| `app/page.tsx` | Portfolio grid: lazy, no `priority`, corrected `sizes`, quality 74. Packages: tablet breakpoint added. About portrait: removed `priority`, added `sizes="(max-width: 768px) 100vw, 488px"`. Footer logo: lazy. Section backdrops use the overlay quality (60). |
| `components/background-image.tsx` | Default quality 60 (these photos sit behind a 15–20 % dark overlay), explicit `loading="lazy"` unless `priority`. |
| `components/instagram-carousel.tsx` | Removed `priority` (far below the fold), accurate `sizes`, quality 74. |
| `components/product-card.tsx` / `components/shop-image-viewer.tsx` | Quality 76 for cards, 82 + accurate `sizes` for the lightbox; removed per-image `console.log`s. |
| `app/shop/page.tsx`, `app/frame-collective/page.tsx` | Hero images: `sizes="100vw"`, `fetchPriority="high"`, quality 72; Frame Collective backdrop quality 60. |
| `app/layout.tsx` | Removed unused font preconnects; added `metadataBase`; iOS icon now `/apple-touch-icon.png` (6.6 KB, generated from the original logo at 180×180) instead of the 1.4 MB PNG; `bg-background` on `<html>`. |
| `lib/package-catalog.ts` | Fixed `/images/events/nightclub-red.jpg` (did not exist) → `/images/nightclub-red.jpg`. |

Quality is tuned per context: hero 72, portfolio/packages/products 74–76, portrait 76, overlays 60,
lightbox 82. The optimizer picks AVIF first, falls back to WebP, then the original JPEG — all at the
width the browser selects from `srcset` (mobile devices get 360–828 px files instead of 1900+ px).

## 3. Measured results

### 3.1 Page image weight (production build, AVIF delivery)

Each figure sums every image in the page's HTML at the width a browser would choose for that viewport,
compared with downloading the corresponding original files.

| Page | Viewport | Images | Original | Optimized | Reduction |
| --- | --- | --- | --- | --- | --- |
| Homepage `/` | Mobile 390 px @2x | 22 | 22.88 MB | 0.64 MB | **−97.2 %** |
| Homepage `/` | Desktop 1440 px @1x | 23 | 23.94 MB | 0.63 MB | **−97.4 %** |
| Shop `/shop` | Mobile 390 px @2x | 20 | 21.61 MB | 0.66 MB | **−96.9 %** |
| Shop `/shop` | Desktop 1440 px @1x | 20 | 21.61 MB | 0.33 MB | **−98.5 %** |
| Frame Collective | Mobile 390 px @2x | 14 | 17.36 MB | 0.35 MB | **−98.0 %** |
| Frame Collective | Desktop 1440 px @1x | 14 | 17.36 MB | 0.39 MB | **−97.8 %** |

Black and white / detailed frames are the heaviest: the closing CTA background (`BA9A8951.jpg`,
1.07 MB original) is 211 KB at 1440 px AVIF; the hero image (`BA9A1450.jpg`, 765 KB) is 58 KB at
1920 px and 16 KB at 640 px. Below-the-fold images are lazy, so the real first-load weight is a subset
of the totals above (the hero also mounts only two slides now instead of all twelve).

### 3.2 Full local library converted to display-sized files (`sharp`)

All 105 local photographs (103 JPEG + 2 PNG) capped at 1920 px wide:

| Output | Total size | vs original 121.65 MB |
| --- | --- | --- |
| Original JPEG/PNG | 121.65 MB | — |
| AVIF quality 58 | 19.86 MB | **−83.7 %** |
| WebP quality 78 | 26.51 MB | −78.2 % |
| JPEG quality 80 (mozjpeg) | 30.56 MB | −74.9 % |

On demand the optimizer produces files sized to the actual slot, which is why page-level savings
(§3.1) are much larger than the whole-library cap.

### 3.3 Other metrics

- Prerendered HTML: `/` 10,086 bytes (`Loading...` only) → **92,494 bytes of real markup** with
  responsive `imageSrcSet` preload for the LCP hero. Same for `/shop` (160 KB) and `/frame-collective`.
- Format/cache negotiation verified on `/_next/image`: `Accept: image/avif` → `image/avif`, WebP →
  `image/webp`, `*/*` → `image/jpeg`; `Cache-Control: public, max-age=31536000, must-revalidate`.
  A 1.0 MB portrait is delivered as 12.7 KB AVIF at 640 px (AVIF), 21.4 KB WebP, 34.8 KB JPEG.
- First Load JS: `/` 235 kB, `/shop` 229 kB, `/frame-collective` 221 kB (shared vendor chunk 216 kB).

## 4. Images that may still need manual attention

- **Not referenced anywhere (14 files, ~15 MB):** `shop/harbor-fishing-bw.jpg`,
  `shop/surf-lineup-action.jpg`, `shop/beach-mosaic-hero.jpg`, `shop/camel-sunset-golden.jpg`,
  `shop/surf-action-wave-spray.jpg`, `shop/surf-lineup-turquoise-water.jpg`,
  `shop/surf-wipeout-bw-artistic.jpg`, `events/performer-silhouette-bw.jpg`,
  `events/cultural-performer-bw.jpg`, `landscape/snowy-mountains-bw.jpg`,
  `landscape/alpine-mountains-bw.jpg`, `skate-park-action.jpg`, `products-cover.jpg`,
  `motorcycle/motorcycle-signature-session.png`. They are never downloaded by visitors; leaving them
  does not affect speed, only repository size.
- **Duplicate files (identical MD5):** `images/pink-car-automotive.jpg` =
  `images/automotive/pink-audi-golden-hour.jpg`, and `images/shop/sunset-couple-surfboards.jpg` =
  `images/sunset-couple-silhouette.jpg`. Each copy is optimized separately because the URLs differ.
- **33 remote photographs on Vercel Blob** (`hebbkx1anhila5yf.public.blob.vercel-storage.com`) are
  optimized by `/_next/image` at request time — the first visitor triggers the transform, then it is
  cached. They remain the only images whose originals are not in the repo.
- **Social share image** (`openGraph.images` in `app/frame-collective/layout.tsx`) is served as the
  original 0.63 MB JPEG. It is not part of page weight, but a dedicated 1200×630 file would be lighter
  for scrapers.

## 5. Remaining bottlenecks

- `/` and `/shop` are still `"use client"` pages (~15 kB and ~9 kB of page JS). Moving the static
  sections to React Server Components would shrink the client bundle further; it is a larger refactor
  with a higher risk of visual regressions.
- The shared vendor chunk is 216 kB (React, Next runtime, Radix primitives, Lucide icons).
- The Elfsight Google Reviews widget and chatbot load third-party scripts after the page becomes
  idle (`lazyOnload` + `data-elfsight-app-lazy`); they still add requests and main-thread work once
  loaded.
- Vercel Image Optimization does the AVIF/WebP conversion and caches it on the CDN; the first request
  for a new `(image, width, format)` combination pays the encoding cost (typically a few hundred ms)
  before it is cached for 30 days.

## 6. How to verify

```bash
npm run build && npm start
curl -s http://localhost:3000/ | grep -o '/_next/image[^"]*' | head          # srcset is present
curl -sI -H 'Accept: image/avif' 'http://localhost:3000/_next/image?url=%2Fimages%2Fportraits%2Fstudio-portrait-bw.jpg&w=640&q=74'
```

Note: the v0 preview runs `next dev`, and v0's preview runtime forces `images.unoptimized` in
development, so the preview serves original files. Publish/deploy (or `next build && next start`) to
see the optimized delivery measured above.
