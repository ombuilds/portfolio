# Om Ingle — portfolio

A single-page portfolio, hand-written in HTML, CSS and vanilla JS. No build step, no
dependencies, no framework. Paper-white canvas, a lilac/blue wash, a giant serif hero, two
full-width project cards led by real app screenshots, and a monochrome graphite/bone dark theme.
The content follows the résumé: NexQuery and ZeroClash, the same toolkit rows, education and
achievements.

```
portfolio/
├─ index.html                     # all content lives here
├─ assets/
│  ├─ styles.css                 # tokens + layout
│  ├─ main.js                    # nav, scroll-spy, reveals, theme toggle, copy, IST clock
│  ├─ favicon.svg
│  ├─ og.png                     # 1200×630 social card
│  ├─ Om-Ingle-Resume.pdf
│  ├─ img/                       # compressed WebP stills + project screenshots
│  └─ logos/                     # single-colour tech icons (toolkit + project stacks)
├─ _og/og-card.html              # source for og.png
├─ .nojekyll
└─ README.md
```

## Preview locally

Any static server works. From this folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly with a double-click also
works; fonts are fetched from Google Fonts, so an internet connection is needed for the
intended typography (the stack falls back to Georgia/system sans offline).

## Deploy

The site is live at <https://om-ingle.vercel.app/> on Vercel, served straight from the
`main` branch of <https://github.com/ombuilds/portfolio>. There is no build step and no
environment configuration — `index.html` and `assets/` are published as-is. Pushing to
`main` triggers a redeploy when the repo is connected in the Vercel project; otherwise:

```bash
npx vercel --prod
```

### Vercel setup

Import the repo at <https://vercel.com/new> with the framework preset *Other*, no build
command and `.` as the output directory.

### GitHub Pages (alternative)

**Option A — user site (`ombuilds.github.io`)**

1. Create a repository named `ombuilds.github.io` under the `ombuilds` account.
2. Push the contents of this folder to the `main` branch (not a parent folder — `index.html`
   must sit at the repo root).
3. Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.
4. Visit <https://ombuilds.github.io> in a minute or two.

**Option B — project site (`ombuilds.github.io/portfolio`)**

Push to any repo, enable Pages the same way, and the site is served from
`https://ombuilds.github.io/<repo>/`.

A custom domain (e.g. `omingle.dev`) can be added under Settings → Pages → Custom domain.

### Open Graph and canonical URL

`<head>` already uses absolute URLs for the canonical link, `og:url`, `og:image` and
`twitter:image`, all pointing at `https://om-ingle.vercel.app/`. If the domain changes,
update those four values (and the two `:alt` strings stay as they are):

```html
<link rel="canonical" href="https://om-ingle.vercel.app/">
<meta property="og:url" content="https://om-ingle.vercel.app/">
<meta property="og:image" content="https://om-ingle.vercel.app/assets/og.png">
<meta name="twitter:image" content="https://om-ingle.vercel.app/assets/og.png">
```

## Editing content

Everything is in `index.html`, in the order it appears:

| Block | Where |
| --- | --- |
| Hero headline / subcopy / quick facts | `<section class="hero">` |
| Project cards, screenshots, stack chips, links | `<section id="work">` |
| Skills rows | `<section id="toolkit">` |
| Bio, education timeline, signals | `<section id="story">` |
| Email, socials | `<section id="contact">` |

Colours, type and spacing are tokens at the top of `assets/styles.css`. The dark palette is a
second block at the bottom of the same file:

```css
--paper: #FBFAF9;  --ink: #15131A;  --blue: #2B4EFF;  --lilac: #B9A5F7;   /* light */
--paper: #131312;  --ink: #EDEAE4;  --blue: #E6E2D9;  --lilac: #E6E2D9;   /* dark  */
```

The dark theme is deliberately monochrome: the `--blue` slot holds a bone tone used for the
status dot, link hovers and chip borders, so no hue survives except the photography.

The images live in `assets/img/` and are already cropped and compressed:

| File | Used for | Source |
| --- | --- | --- |
| `work-nexquery.webp` | NexQuery card screenshot (16:10) | live NexQuery dashboard: question → generated SQL → read-only check → results |
| `work-zeroclash.webp` | ZeroClash card screenshot (16:10) | live ZeroClash booking page with a selected 2:00 pm slot |
| `study-01.webp` | full-bleed "Study 01" band | *Dead Poets Society* still, bottom trimmed to 5:3 |
| `contact-saul.webp` | square contact portrait | *Better Call Saul* still, centre-right square |
| `footer-starry.webp` | footer strip | *The Starry Night*, top 700px of the painting |

The two project screenshots were captured from the live apps at 2000×1400, cropped to 16:10
and saved as 1600×1000 WebP. They sit in a CSS browser frame on a lilac/blue stage (charcoal in
dark mode). NexQuery's UI is dark and ZeroClash's is light, so the frame stays a neutral
charcoal in both themes.

To swap the resume, replace `assets/Om-Ingle-Resume.pdf` (keep the filename, or update the
two links in the nav and contact section).

To refresh the social card, open `_og/og-card.html`, screenshot the 1200×630 page and save
over `assets/og.png`.

## Light and dark theme

The nav has a sun/moon toggle. A first visit opens in the light theme regardless of the
visitor's OS setting; the toggle switches to dark and that explicit choice is saved in
`localStorage` under `om-theme` (and restored on the next visit). The theme is applied by a
small inline script in `<head>` before the stylesheet loads, so there is no flash of the wrong
theme. `<meta name="theme-color">` updates with the theme.

## Details worth knowing

- Type: **Instrument Serif** for display, **Inter** for body, **JetBrains Mono** for labels.
- Motion: hero line reveals, scroll-triggered fades, a pointer-follow glow, and a live IST
  clock. All of it is disabled under `prefers-reduced-motion: reduce`.
- The project cards use real screenshots of the live apps (about 55–65 KB each) inside a slim
  browser frame that shows the live URL. The toolkit and stack icons are monochrome SVGs,
  inverted for the dark theme.
- The ZeroClash live demo runs on Render's free tier, so the card carries a small
  "wakes in ~30 s" note for the first visit after it sleeps.
- Photography: the two film stills are studio frames used as personal references — fine for a
  portfolio, but not licensed for commercial use. *The Starry Night* (1889) is public domain.
- Accessibility: skip link, visible focus rings, semantic headings, descriptive alt text on
  project screenshots, `aria-hidden` on decorative browser chrome, `aria-pressed` on the theme
  toggle, and AA-contrast body text in both themes.
- No analytics, no cookies, no third-party JavaScript.
