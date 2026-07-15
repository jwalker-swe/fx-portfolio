# Jordan — FX Artist & 3D Motion Designer Portfolio

React + TypeScript, built with Vite. Includes client-side routing for
individual Motion & Design project pages and a global Vimeo demo-reel modal.

## Structure

```
src/
  components/        Hero, Nav, WorkSection, MotionSection, LabSection,
                      AboutSection, Contact, PosterWall, ReelWall, Reveal, Grain
  context/
    ReelModalContext.tsx   Global Vimeo picture-in-picture modal (see below)
  pages/
    Home.tsx           Composes all homepage sections
    ProjectPage.tsx     Generic motion project detail page (brief, media
                        gallery, prev/next nav, all-projects gallery)
  data/projects.ts      All content — film credits, poster list, motion
                        projects (with slugs/briefs/media), lab experiments,
                        studios, skills, and the two Vimeo reel IDs
  App.tsx               Routes: "/" -> Home, "/motion/:slug" -> ProjectPage
  index.css              All styling
public/
  posters/              15 real poster images used in the Poster Wall and
                        the three Selected Work cards
vercel.json             SPA rewrite rule (routes all paths to index.html so
                        direct links like /motion/nami-matcha work on Vercel)
```

## Local development

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build
```

## Setting the demo reel videos

In `src/data/projects.ts`:
```ts
export const VIMEO_FX_REEL_ID = '438942927'       // already set
export const VIMEO_MOTION_REEL_ID = ''            // add your motion reel's Vimeo ID here
```
Until `VIMEO_MOTION_REEL_ID` is set, clicking "View Motion Reel" shows an
alert reminding you to add it — nothing breaks silently.

## Adding/editing content

Everything — film credits, the full poster wall list, motion projects
(including their individual page briefs and media galleries), lab
experiments, studios, and skills — lives in `src/data/projects.ts` as typed
arrays/objects. Add a poster image to `public/posters/` and an entry to the
`posters` array to add it to the Poster Wall. Add an entry to
`motionProjects` (with a unique `slug`) to add a new motion project — its
card, reel wall entry, and full detail page (with prev/next cycling and the
"Jump To" gallery) are all generated from that one array automatically.

## Deploying to Vercel

**Option A — Vercel dashboard (easiest):**
1. Push this project to a GitHub repo.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import
   that repo.
3. Vercel auto-detects Vite; leave the default build settings (`npm run
   build`, output directory `dist`) and click **Deploy**.

**Option B — Vercel CLI:**
```bash
npm install -g vercel
vercel          # first deploy, follow the prompts
vercel --prod   # subsequent production deploys
```

## Connecting jordanwalker.xyz

Your domain's DNS is currently pointed at GitHub Pages (four `A` records
for `@`, plus a `www` CNAME). To move it to Vercel:

1. In the Vercel dashboard, open this project → **Settings → Domains** →
   add `jordanwalker.xyz`. Vercel will show you the exact DNS records it
   wants — they're usually:
   - **A record:** Name `@`, Value `76.76.21.21`
   - **CNAME record:** Name `www`, Value `cname.vercel-dns.com`
     (Vercel sometimes shows a project-specific value instead, like
     `xyz123.vercel-dns.com` — always use exactly what's shown in your
     dashboard, since it can differ from the generic example.)
2. In GoDaddy's DNS Records for `jordanwalker.xyz`, **delete the four
   existing GitHub `A` records** and **replace the `www` CNAME's value**
   with whatever Vercel showed you.
3. Add the one new Vercel `A` record for `@`.
4. Wait for DNS to propagate (minutes to a few hours), then check back in
   Vercel's dashboard — it'll show a verified checkmark and auto-provision
   an SSL certificate once DNS resolves correctly.
5. If Chrome previously cached an HSTS policy for this domain (from its
   time on Vercel before, or GitHub Pages), you may need to clear it once:
   `chrome://net-internals/#hsts` → delete domain security policies for
   `jordanwalker.xyz` and `www.jordanwalker.xyz`.

Since your repo on GitHub Pages will no longer have DNS pointing to it,
you can also remove the custom domain from that repo's **Settings → Pages**
to avoid any confusion later.
