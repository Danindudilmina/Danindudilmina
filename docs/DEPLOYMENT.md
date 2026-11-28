# Build and Deployment

**Status: prepared, not deployed.** No hosting account was connected, so nothing has been published.

## 1. Requirements

- Node.js 20.9 or newer (tested on 22)
- npm 10

## 2. Local development

```bash
npm ci
npm run dev          # http://localhost:3000
```

## 3. Environment configuration

| Variable | Required | Example | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Yes, for production** | `https://danindudilmina.com` | Canonical URLs, sitemap, robots, Open Graph URLs, structured data |

No secrets are needed. There is no backend and no contact form; contact is an email link plus copy-to-clipboard.

## 4. Production build

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run build
```

Output is a fully static site in `out/` (15 HTML pages, assets, `sitemap.xml`, `robots.txt`). It can be served by any static host.

## 5. Deploy (recommended: Vercel)

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repository. Framework preset: Next.js (auto-detected).
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` with your final domain (Production environment).
4. Deploy. Vercel serves `out/` with compression and a CDN automatically.

### Alternatives

- **Netlify / Cloudflare Pages:** build command `npm run build`, publish directory `out`, set `NEXT_PUBLIC_SITE_URL`.
- **GitHub Pages:** GitHub serves a user site only from a repository named `Danindudilmina.github.io`. This repository (`Danindudilmina/Danindudilmina`) is your **profile README** repository, so for Pages either rename or create that repository, or serve it at a project path. A project path needs a `basePath` setting in `next.config.ts`, because all links are root-relative.

## 6. Domain configuration

1. Buy a domain (e.g. a `.com` with your name).
2. In Vercel → Project → **Settings → Domains**, add `yourdomain.com` and `www.yourdomain.com`.
3. At your registrar, create the DNS records Vercel shows. Typically:
   - `A` record for the apex (`@`) → `76.76.21.21`
   - `CNAME` for `www` → `cname.vercel-dns.com`
4. Choose one primary host (apex or www) and redirect the other to it. HTTPS is issued automatically.
5. Set `NEXT_PUBLIC_SITE_URL` to the primary host and redeploy.

## 7. SEO checklist

| Item | Status |
|---|---|
| Unique `<title>` and meta description per page | Done |
| Canonical URL per page | Done (depends on `NEXT_PUBLIC_SITE_URL`) |
| Open Graph and Twitter card tags; 1200×630 images (`/og/default.png`, `/og/know-the-room.png`) | Done |
| `sitemap.xml` and `robots.txt` | Done (generated at build) |
| JSON-LD: `Person` on home, `CreativeWork` on case studies | Done |
| Semantic headings (one `h1` per page), descriptive alt text | Done, verified by QA |
| `lang="en-GB"` | Done |
| After launch: verify the domain in Google Search Console and submit `/sitemap.xml` | **To do (needs your Google account)** |
| After launch: test a share preview with LinkedIn Post Inspector | **To do** |
| Add the portfolio URL to LinkedIn, Behance, GitHub profile and CV | **To do** |

## 8. Maintenance

- **Content:** `content/site.ts` (profile, experience, tools) and `content/projects.ts` (projects and case studies). Components never hold copy.
- **Images:** put originals in `assets-src/<project>/`, run `npm run images` (writes WebP variants to `public/images/` and updates `content/image-manifest.json`), then reference them by id, e.g. `"message-hub/overview"`.
- **Availability badge:** set `availability` in `content/site.ts` (e.g. `"Open to new roles"`). It is `null` and hidden until you confirm.
- **OG images:** edit and run `npm run og` (needs Playwright with Chromium).
- **QA:** `BASE=http://localhost:4173 npm run test:e2e` after serving `out/`.
