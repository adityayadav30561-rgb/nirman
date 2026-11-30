// Words and screens of the app development page (/services/apps/;
// docs/sections/p1b-apps.md). The service facts (title, steps, deliverables,
// questions) are in content/service-pages.ts under "apps". Every screen here
// is a real screenshot of an app we built (public/images/work/app-*), and
// every feature named is shown on the screen next to it. Do not add a
// feature or a number that the screens do not show.

export type Screen = { path: string; label: string; os?: "ios" | "android" };

export const appsHero = {
  phones: { left: "app-events/01-home", centre: "app-toys/04-home", right: "app-ayurveda/07-home" },
  /** each is a feature visible in one of the three apps */
  chips: ["Sign in with a one-time code", "Live order tracking", "Works without signal"],
};

export const appsProof = {
  title: "Three apps we designed and built",
  line: "Real apps, shown as they are: shopping, wellness and a tool for a team. Open one to see every screen.",
};

/** Maharishi Ayurveda, from first open to a paid consultation. */
export const appsStory = {
  eyebrow: "One app, start to finish",
  title: "From the first tap to a delivered order",
  line: "How Maharishi Ayurveda works for its users. Each screen was designed with the team before a line of code.",
  steps: [
    { path: "app-ayurveda/01-onboarding-1", title: "A welcome that sets the tone", text: "Three short screens introduce the brand and what the app does, in its own colours and photography." },
    { path: "app-ayurveda/04-onboarding-interests", title: "Personal from the first minute", text: "Users pick up to three wellness goals. Their home screen and recommendations follow those choices." },
    { path: "app-ayurveda/06-otp", title: "Sign in with a one-time code", text: "A mobile number and a six-digit code. No password to forget, and guests can browse first." },
    { path: "app-ayurveda/07-home", title: "A home screen that knows the user", text: "It greets them by name, shows the order on its way and today's ritual, then products for their goals." },
    { path: "app-ayurveda/13-product-detail", title: "Product pages that sell", text: "Pack sizes, price and offer, ratings and how to use it, with Add to cart always within reach." },
    { path: "app-ayurveda/10-order-tracking", title: "Every order, tracked", text: "A timeline from order placed to delivered, with the courier and the tracking number." },
    { path: "app-ayurveda/15-consult", title: "Book a consultation in the app", text: "A video or phone consultation with a Vaidya, booked from its own tab." },
  ] as { path: string; title: string; text: string }[],
};

export const appsKinds = {
  title: "Four kinds of apps we build",
  line: "For your customers, for your team, or the first version of a new idea. Each picture is a screen from one of our apps.",
  items: [
    { title: "Shopping and booking apps", line: "Catalogues, carts, offers, checkout, order tracking and bookings for your customers.", from: "Toys Cartel", screens: [{ path: "app-toys/11-product-detail", label: "Product" }, { path: "app-toys/14-cart", label: "Cart" }] },
    { title: "Apps for your team", line: "Internal tools for field staff, sales and operations, with calendars, checklists and offline mode.", from: "Event Intelligence India", screens: [{ path: "app-events/08-event-day", label: "Event Day", os: "android" }, { path: "app-events/07-calendar", label: "Calendar", os: "android" }] },
    { title: "First versions for founders", line: "The core of your idea on Android and iPhone, ready to show users and built to grow.", from: "Maharishi Ayurveda", screens: [{ path: "app-ayurveda/04-onboarding-interests", label: "Goals" }, { path: "app-ayurveda/05-login", label: "Sign in" }] },
    { title: "App and website together", line: "The same app as an installable web app from the same code, plus a web admin panel for your team.", from: "Event Intelligence India", screens: [{ path: "app-events/03-explore", label: "Explore", os: "android" }, { path: "app-events/04b-explore-map", label: "Map", os: "android" }] },
  ] as { title: string; line: string; from: string; screens: Screen[] }[],
};

export const appsWall = {
  eyebrow: "Designed, then built",
  title: "47 screens across three apps",
  line: "Every one of these screens was drawn and agreed before it was built. Yours will be too: you try them on your own phone first.",
};

/** Features, each with the app that has it (shown on its screens). */
export const appsFeatures = {
  title: "Features your users expect, built in",
  line: "The pieces most apps need, each already built and running in one of our apps.",
  items: [
    { icon: "key", title: "Sign in with a one-time code", line: "Mobile number and OTP, no password.", app: "Maharishi Ayurveda" },
    { icon: "cart", title: "Cart, offers and checkout", line: "Offers applied by themselves in the cart.", app: "Toys Cartel" },
    { icon: "truck", title: "Order tracking", line: "From placed to delivered, with the courier.", app: "Maharishi Ayurveda" },
    { icon: "search", title: "Search in plain words", line: "Typed questions turned into filters.", app: "Event Intelligence India" },
    { icon: "map", title: "Maps and location", line: "A map of India with counts per city.", app: "Event Intelligence India" },
    { icon: "offline", title: "Works without signal", line: "The day's details saved on the phone.", app: "Event Intelligence India" },
    { icon: "calendar", title: "Calendar and reminders", line: "Plans, visits and reminders in one place.", app: "Event Intelligence India" },
    { icon: "sparkles", title: "Personal recommendations", line: "Content chosen from the user's goals.", app: "Maharishi Ayurveda" },
    { icon: "moon", title: "Light and dark mode", line: "Follows the phone's own setting.", app: "Event Intelligence India" },
  ],
};

export const appsPlatforms = {
  eyebrow: "One codebase",
  title: "Android, iPhone and the web, from the same code",
  line: "We build with React Native and Expo: one codebase that becomes an Android app, an iPhone app and an installable web app. Where a feature needs native code, we write it.",
  screen: "app-events/01-home",
  points: [
    { title: "Published in your accounts", line: "App Store and Google Play pages, screenshots and review, under your name." },
    { title: "Updates without waiting", line: "Small fixes can reach users' phones without a new store release." },
    { title: "An admin panel on the web", line: "Your team manages products, content, orders and users from a browser." },
  ],
};
