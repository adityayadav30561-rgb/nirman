# P1b App development page (`/services/apps/`)

User request (2026-11-30): "in services, i need a page for app development,
and it should look the best of the best ... separate mobile apps from custom
software and give it its own page".

## What changed around it

- App development is the fifth service everywhere: `service-pages.ts`
  (`apps`, quote key `app`), `services.ts`, nav, footer, quote bar options,
  pages index, services hub (5 columns), About, "Works even better together".
- Custom software no longer mentions mobile apps: its "Mobile apps" tile is
  now "Customer and partner portals" (FixIt Pro, a made-up company, in
  `visuals/software.tsx`); React Native left its tools.

## Page (top to bottom)

1. Hero (variant A, below): copy, Get a quote + See the apps we built; three
   real screens fanned in code-built phones (`components/apps/device.tsx`:
   iPhone with titanium rim and Dynamic Island, Android with punch-hole and
   an optional browser address bar), three feature chips.
2. Three apps we designed and built: cards linking to `/work/apps/<slug>/`.
3. One app start to finish: Maharishi Ayurveda in 7 steps; sticky phone
   whose screen cross-fades to the step being read (Framer Motion); on
   phones each step shows its own phone.
4. Four kinds of apps: 2 x 2 cards, two real screens each.
5. Wall of all 47 screens (ink, tilted, columns move against each other on
   scroll, GSAP scrub).
6. Features 3 x 3, each naming the app that has it.
7. One codebase: the same screen as iPhone, Android and web app.
8. Shared: steps, deliverables, questions, quote form, other services.

Content: `src/content/apps-page.ts` (no feature or number the screens do not
show). Screen top colours: `tools/apps/screen-colours.py` ->
`src/content/app-screen-colours.ts`. Motion: `components/motion/apps-motion.tsx`
plus `ServiceMotion`. Reduced motion: everything static and visible (checked).

## Hero variants (lab `/lab/apps/`, removed after the build)

| Variant | Idea | Score /70 |
|---|---|---|
| A | Three phones fanned (Android, iPhone, iPhone), feature chips | **62** |
| B | Centred copy, five phones in a row rising from an orange glow | 57 |
| C | Two phones turned in 3D inside orbit rings with platform labels | 56 |

A chosen: the screens are largest and most readable, both phone kinds show,
and the chips name real features. B crops the phones; C shows only two apps.

Shots: `shots/p1b-apps-hero-1440.webp`, `p1b-apps-hero-375.webp`,
`p1b-apps-story-1440.webp`, `p1b-apps-wall-1440.webp`.

## Gotcha

Positioning a phone with an `absolute` class passed to `IPhone`/`Android`
clashes with the frame's own `relative`: always wrap the phone in a
positioned div. Animate an inner element, not the wrapper that has
`data-depth` (both would write `transform`).
