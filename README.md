# Eternal Labs

The first public site for Eternal Labs. Next.js (App Router), TypeScript, Tailwind CSS v4, content as files, one WebGL hero.

The site says what the lab is and what it is not. At the time of writing it is one founder and two draft projects, and the pages are built to look deliberate at exactly that stage.

## Run it

```bash
npm install
cp .env.example .env.local   # optional; everything has a designed fallback
npm run dev                  # http://localhost:3000
```

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npm run build       # static generation + content validation
npm start           # serve the production build
```

Node 20 or newer. The build fails loudly if a content entry is malformed, if a project's MDX is missing a required section, or if a reference (team member, domain) points at something that does not exist.

## The design

**Concept.** The page is a climb. The visitor starts at the thin blue edge of the atmosphere and rises into deep space as they scroll; the mission statement is the structure of the page. Boldness is spent in one place, the hero ascent. Everything below it is quiet: rules, bands, rows and tables rather than a grid of identical cards.

**Palette.** Dark only, no toggle, no neon.

| Token | Hex | Use |
| --- | --- | --- |
| `--void` | `#070A14` | Deepest background |
| `--deep` | `#0E1428` | Section bands |
| `--twilight` | `#1A2342` | Rules and raised surfaces at low opacity |
| `--limb` | `#4A7FB5` | Horizon glow, diagram strokes |
| `--starlight` | `#ECE8DF` | Primary text |
| `--dust` | `#98A0B3` | Secondary text |
| `--foil` | `#C9A45C` | The single accent: focus rings, hover on links, one element per illustration |

Text links use `--limb-ink` (`#86A9CE`), a lightened derived value: `--limb` itself does not reach 4.5:1 for body-sized text on `--void`. `--limb` is reserved for the horizon and for graphic strokes, where contrast rules are different. `--foil` is never a large fill.

**Type.** Newsreader for display (variable, optical-size axis, light weight at large sizes, tight tracking), Hanken Grotesk for body and UI, IBM Plex Mono only where the content is data: project IDs, dates in fact tables, statuses in the fact sheet. All self-hosted through `next/font`, no external font request at runtime. Body text is 17 to 18px with a 1.65 to 1.75 line height and a measure under 75 characters.

**Motion.** One canvas, one short sequence, then scroll.

- 0 to 2s: stars resolve out of the dark, the horizon rises into the bottom of the screen, the headline settles 16px upward. The headline is painted at full opacity on the first frame, so it can be the LCP element.
- Scroll 0 to 1 across the hero and vision: the camera rises, the horizon drops out of frame, the glow loses intensity, star brightness shifts, and the hero copy lifts and fades over the last fifth of the pinned section. CSS variables (`--ascent`, `--hero-fade`, `--hero-lift`) carry the values to the page.
- Below that, nothing moves by itself. The three domain illustrations draw once when they scroll into view and then rest. Opening, filtering and navigating are the only other motion.

`prefers-reduced-motion` gets a composed static frame, no parallax and no draw-on. GSAP is fetched on the first scroll, and the illustration GSAP only when a figure approaches the viewport; the page is complete without either.

## What changed after the critique

The first plan for this page had a full-bleed "space" hero image, a three-card domain row, and a section per commitment with a small heading each. Run against the anti-slop list it failed on three counts: any space startup could ship that page, the cards flattened three different kinds of work into one shape, and the four commitments were already a list, so making them cards added nothing.

What changed:

- The hero image became a scene that responds to the visitor. That is the one place the site is allowed to be expensive.
- The domain row became three full-width bands with different heights and different illustrations, in order of importance, with Space Technology first and taller.
- The commitments stayed a plain two-column list of headings and sentences. No cards, no icons, no numbers.
- Projects, the log, team and community each got the structure their content actually has: rows, a timeline, a person block, a list of ways in.
- The status line moved into the vision section, where it is read rather than skimmed past.

## Content

Everything editable lives in `/content`. It is typed TypeScript, validated by Zod at build time (`lib/content/schema.ts`).

| File | What it holds |
| --- | --- |
| `site.ts` | Site copy: mission, commitments, community ways, join text, status line |
| `domains.ts` | The three domains, their copy, data sources and illustration key |
| `projects.ts` | Project records; bodies in `projects/*.mdx` |
| `team.ts` | People |
| `careers.ts` | Open roles on `/careers` |
| `log.ts` | Milestones, publications, events, recognition |
| `publications.ts` | Papers, preprints, notes |
| `events.ts` | Community events |

### Add a project

1. Add a record to `content/projects.ts`:

   ```ts
   {
     slug: "new-project",
     title: "New project",
     summary: "One sentence, no adjectives.",
     domain: "space",
     status: "in-development",
     visibility: "draft",
     startedAt: "2026-12-01",
     tags: ["orbital mechanics"],
     team: [{ memberSlug: "pradumna", role: "Lead" }],
     bodyPath: "content/projects/new-project.mdx",
   }
   ```

2. Create `content/projects/new-project.mdx`. Two sections are required and the build fails without them:

   ```mdx
   ## Problem

   What is hard, and for whom.

   ## Limitations and open questions

   What this does not do, and what is still unknown.
   ```

   Optional sections: `Approach`, `Data and sources`, `Results`, `Roadmap`, `Citations`. `Results` renders only if it is present; a project without results should not have the section.

3. Run `npm run dev`, look at `/projects/new-project`, then set `visibility: "public"` when the founder is ready to publish. Drafts are excluded from production builds entirely, including their pages and their place in listings.

### Add a team member

Add an entry to `content/team.ts` with `kind: "founder" | "cofounder" | "core" | "advisor" | "contributor"`. Founders and co-founders render larger; everyone else joins the grid below. The tile invites someone to join, so the layout reads correctly with one person, three, or twenty. Photos are optional: without one, a typographic monogram is drawn. Draft profiles are hidden in every environment until their fields are filled and `visibility` is `"public"`.

### Add a role

Add an entry to `content/careers.ts`. `status: "open"` renders the role on `/careers`; set it to `"closed"` to hide it without deleting the text. Each role needs a title, area, location, commitment, summary, at least two responsibilities and at least two requirements. Keep compensation and benefits out until they are real.

### Add a log entry

Append to `content/log.ts`:

```ts
{ date: "2026-12-01", kind: "milestone", title: "First public release", description: "One or two sentences." }
```

`kind` is `milestone`, `publication`, `event` or `recognition`. The home timeline sorts by date, newest first, and the empty state disappears as soon as there is one entry.

### Add a publication or an event

Same pattern in `content/publications.ts` and `content/events.ts`. Authors can be a `memberSlug` or a plain name; the research page links known members to their profiles.

### Adding a fourth domain

Domains are data. Add an entry to `content/domains.ts` (key, path, name, short name, tagline, copy, data sources, `illustration`), then add a case to `Illustration` in `components/domains/illustrations.tsx` — or reuse an existing key. Navigation, the home bands, the footer, the domain route and the project filters all read from the array, so nothing else changes.

## Change the logo

`components/site/logo.tsx` is the only place the mark exists. The wordmark is set in Newsreader; the element with `logo__mark` is the slot for a future mark. Put an SVG inside that span and the header and footer both change.

## Environment variables

Copy `.env.example` to `.env.local`. Nothing here is required to run the site; each unset value has a designed empty state rather than a fake one.

| Variable | What it does | When unset |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, robots, Open Graph | Falls back to `http://localhost:3000` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Address on `/contact` and in the footer | The page says the address is being set up |
| `NEXT_PUBLIC_COMMUNITY_URL` | The community invite link | Buttons explain that the link is coming, and point at `/community` |
| `NEWSLETTER_ENDPOINT` | Server-side URL that receives newsletter signups | The form returns a 503 and says the endpoint is not connected yet |
| `RESEND_API_KEY` | Sends contact-form introductions by email | `/api/contact` returns a 503 and says the form is not connected |
| `CONTACT_TO_EMAIL` | Inbox that receives introductions | `eternal.labs.official@gmail.com` |
| `CONTACT_FROM_EMAIL` | Sender on those emails | `Eternal Labs <onboarding@resend.dev>` |

The browser posts to `/api/newsletter` and `/api/contact`. The contact route validates the body with Zod, rejects bots with a honeypot field, and sends name, email, skills, introduction and fun fact through Resend with the submitter as `Reply-To`, so replying in Gmail answers them directly. Newsletter signups are forwarded to `NEWSLETTER_ENDPOINT`, so that URL stays private.

Until a domain is verified in Resend, the default `onboarding@resend.dev` sender can only deliver to the address that owns the Resend account. Create the account with `eternal.labs.official@gmail.com`, or verify the real domain and set `CONTACT_FROM_EMAIL` to an address on it.

## Deploy

Vercel, or any host that runs Next.js:

1. Push the repository and import it.
2. Set `NEXT_PUBLIC_SITE_URL` to the real origin (canonical URLs and cards depend on it).
3. Add the contact, community, Resend and newsletter variables.
4. Build with `npm run build`.

The only server code is the two API routes and the generated Open Graph images. Everything else is statically generated, including one card per public project. `next build` on a machine with no network access to Google Fonts is fine: the fonts are downloaded into the build output at build time.

A pure static export is possible but is a deliberate change: set `output: "export"` in `next.config.ts` and remove or replace the two API routes (the forms would then post directly to an external endpoint, or be removed). Per-project Open Graph images would also need to be generated ahead of time. The site is written so that this is a small, contained change rather than a redesign.

## Performance and accessibility

- One WebGL canvas, device pixel ratio capped at 1.5, rendering paused when the hero is off screen, a static SVG star field behind it if WebGL is unavailable or the device is constrained.
- The WebGL chunk is fetched after first paint; GSAP is fetched on the first scroll and only for illustrations that are near the viewport.
- No layout shift from the canvas: it is fixed, behind everything, and never changes document height.
- Lighthouse (production build, mobile, simulated slow 4G, CPU throttled 4x): accessibility 100, best practices 100, SEO 100, CLS 0. Performance 78 — LCP 3.2s simulated, against a measured 0.85s LCP in a real browser with the same 4x CPU throttle. The gap is the simulated network cost of the 129KB display font plus the length of the page; it is the one budget in the brief that is not met.
- Keyboard: skip link first, visible `--foil` focus ring on every control, the mobile menu traps focus, Escape closes it and returns focus to the trigger.
- Reduced motion: the ascent is replaced by a composed static frame, the illustrations are final drawings, and nothing animates on scroll.

## Structure

```
app/            routes, metadata, API routes, sitemap, robots, OG images
components/     home sections, domain illustrations, projects, site chrome, sky
content/        all editable content and project MDX
lib/            content validation and loading, ascent state, formatting
app/globals.css design tokens, type scale, and the page's component styles
```
