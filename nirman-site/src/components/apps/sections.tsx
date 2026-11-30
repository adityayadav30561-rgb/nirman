import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, CloudOff, KeyRound, MapPinned, Moon, Search, ShoppingCart, Sparkles, Truck, type LucideIcon } from "lucide-react";
import { Android, IPhone, screen } from "@/components/apps/device";
import { Story } from "@/components/apps/story";
import { heroGrid } from "@/components/services/service-hero";
import { appsFeatures, appsKinds, appsPlatforms, appsProof, appsStory, appsWall, type Screen } from "@/content/apps-page";
import { apps } from "@/content/work";

/*
 * Sections of the app development page (docs/sections/p1b-apps.md), between
 * the hero and the shared service sections: the three apps (cards linking to
 * their case studies), one app start to finish (sticky phone), four kinds of
 * apps (bento, two phones each), the wall of all 47 screens (ink, columns
 * moving on scroll), features (3 x 3) and one codebase for three platforms.
 * Every screen is a real screenshot (public/images/work/app-*).
 */

const h2 = "rv text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.12] font-semibold tracking-[-0.03em]";
const eyebrow = "rv text-[0.78rem] font-semibold tracking-[0.08em] uppercase";

function Phone({ s, sizes, className = "" }: { s: Screen; sizes: string; className?: string }) {
  const alt = `${s.label} screen`;
  return s.os === "android" ? <Android path={s.path} alt={alt} sizes={sizes} className={className} /> : <IPhone path={s.path} alt={alt} sizes={sizes} className={className} />;
}

/* ---------- the three apps ---------- */

const covers: Record<string, { back: Screen; front: Screen; tint: string }> = {
  ayurveda: { back: { path: "app-ayurveda/09-home-recommended", label: "Shop by need" }, front: { path: "app-ayurveda/13-product-detail", label: "Product" }, tint: "bg-[linear-gradient(160deg,#f4efe6,#e7dfd0)]" },
  events: { back: { path: "app-events/05-event-detail", label: "Event detail", os: "android" }, front: { path: "app-events/04b-explore-map", label: "Map of India", os: "android" }, tint: "bg-[linear-gradient(160deg,#2b3140,#141820)]" },
  toys: { back: { path: "app-toys/06-home-more", label: "New and trending" }, front: { path: "app-toys/11-product-detail", label: "Product" }, tint: "bg-[linear-gradient(160deg,#eef2f8,#dfe6f1)]" },
};

export function AppsProof() {
  return (
    <section aria-labelledby="ap-proof" className="py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[40rem]">
            <p className={`${eyebrow} text-brand`}>Our work</p>
            <h2 id="ap-proof" className={`${h2} mt-3`}>{appsProof.title}</h2>
          </div>
          <p className="rv max-w-[26rem] text-[0.95rem] text-muted">{appsProof.line}</p>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {apps.map((a) => {
            const c = covers[a.key];
            return (
              <li key={a.slug} className="rv">
                <Link href={`/work/apps/${a.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line transition-shadow duration-300 hover:shadow-[0_2rem_4rem_-2rem_rgba(18,20,24,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                  <div className={`relative h-[22rem] overflow-hidden ${c.tint}`}>
                    <div className="absolute top-[2.2rem] left-[12%] w-[9.5rem] -rotate-[7deg] transition-transform duration-500 group-hover:-translate-x-2 group-hover:-rotate-[9deg]">
                      <Phone s={c.back} sizes="10rem" />
                    </div>
                    <div className="absolute top-[3.6rem] right-[12%] w-[10.5rem] rotate-[5deg] transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-[7deg]">
                      <Phone s={c.front} sizes="11rem" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[0.75rem] font-semibold tracking-[0.06em] text-brand uppercase">{a.kind}</p>
                    <h3 className="mt-1.5 text-[1.3rem] font-semibold tracking-[-0.02em]">{a.name}</h3>
                    <ul className="mt-4 flex flex-col gap-2">
                      {a.points.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-[0.9rem] text-ink/75"><Check className="mt-0.5 size-4 shrink-0 text-brand" strokeWidth={3} aria-hidden />{p}</li>
                      ))}
                    </ul>
                    <span className="mt-auto flex items-center gap-2 pt-6 text-[0.9rem] font-medium">
                      See all {a.screens.length} screens
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- one app, start to finish ---------- */

export function AppsStory() {
  return (
    <section aria-labelledby="ap-story" className="bg-[linear-gradient(180deg,#f4efe6,var(--color-page))] py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-[44rem]">
          <p className={`${eyebrow} text-brand`}>{appsStory.eyebrow}</p>
          <h2 id="ap-story" className={`${h2} mt-3`}>{appsStory.title}</h2>
          <p className="rv mt-4 text-[1rem] text-muted">{appsStory.line}</p>
        </div>
        <div className="mt-14">
          <Story steps={appsStory.steps} />
        </div>
        <Link href="/work/apps/maharishi-ayurveda/" className="rv group mt-12 inline-flex h-12 items-center gap-2 rounded-full border border-ink-2/80 bg-white/70 px-6 text-[0.9rem] font-medium transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
          See every Maharishi Ayurveda screen
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </section>
  );
}

/* ---------- four kinds ---------- */

const kindTints = ["bg-[linear-gradient(160deg,#eef2f8,#dfe6f1)]", "bg-[linear-gradient(160deg,#2b3140,#141820)]", "bg-[linear-gradient(160deg,#f4efe6,#e7dfd0)]", "bg-[linear-gradient(160deg,#f1f3f6,#e2e6ec)]"];

export function AppsKinds() {
  return (
    <section aria-labelledby="ap-kinds" className="py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[40rem]">
            <p className={`${eyebrow} text-brand`}>What we build</p>
            <h2 id="ap-kinds" className={`${h2} mt-3`}>{appsKinds.title}</h2>
          </div>
          <p className="rv max-w-[26rem] text-[0.95rem] text-muted">{appsKinds.line}</p>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {appsKinds.items.map((k, i) => {
            const dark = i === 1;
            return (
              <li key={k.title} className={`rv grid overflow-hidden rounded-[1.75rem] ring-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] ${dark ? "bg-band text-white ring-white/10" : "bg-white ring-line"}`}>
                <div className="flex flex-col p-7 lg:p-8">
                  <span className={`text-[0.82rem] font-semibold tabular-nums ${dark ? "text-[#ff9a62]" : "text-brand"}`}>0{i + 1}</span>
                  <h3 className="mt-2 text-[1.35rem] leading-tight font-semibold tracking-[-0.02em]">{k.title}</h3>
                  <p className={`mt-3 text-[0.95rem] ${dark ? "text-white/70" : "text-muted"}`}>{k.line}</p>
                  <p className={`mt-auto pt-6 text-[0.8rem] ${dark ? "text-white/55" : "text-muted"}`}>Shown: {k.from}</p>
                </div>
                <div className={`relative h-[20rem] overflow-hidden sm:h-auto sm:min-h-[22rem] ${kindTints[i]}`}>
                  <div className="absolute top-[2rem] left-[8%] w-[44%] -rotate-[4deg]"><Phone s={k.screens[0]} sizes="11rem" /></div>
                  <div className="absolute top-[4.5rem] right-[6%] w-[44%] rotate-[4deg]"><Phone s={k.screens[1]} sizes="11rem" /></div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- the wall of screens ---------- */

const allScreens = apps.flatMap((a) => a.screens.map(([f, label]) => ({ path: `app-${a.key}/${f}`, label: `${a.name}: ${label}` })));
const extra = ["app-ayurveda/02-onboarding-2", "app-ayurveda/03-onboarding-3", "app-ayurveda/06-otp", "app-ayurveda/12-explore-more", "app-events/00b-onboarding-welcome", "app-toys/02-onboarding-2"];
const wall = [...allScreens, ...extra.map((path) => ({ path, label: "" }))];

export function AppsWall() {
  const cols = 8;
  const columns = Array.from({ length: cols }, (_, c) => wall.filter((_, i) => i % cols === c));
  return (
    <section aria-labelledby="ap-wall" className="ap-wall relative overflow-hidden bg-band text-white">
      <div aria-hidden className={`absolute inset-0 ${heroGrid} [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_60%)]`} />
      <div className="container-page relative pt-20 text-center lg:pt-28">
        <p className={`${eyebrow} text-[#ff9a62]`}>{appsWall.eyebrow}</p>
        <h2 id="ap-wall" className={`${h2} mx-auto mt-3 max-w-[40rem]`}>{wall.length} screens across three apps</h2>
        <p className="rv mx-auto mt-4 max-w-[36rem] text-white/70">{appsWall.line}</p>
      </div>
      <div className="relative mt-14 h-[34rem] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_80%,transparent)] lg:h-[44rem]">
        <div className="absolute top-[-8rem] left-1/2 flex w-max -translate-x-1/2 -rotate-[8deg] gap-4 sm:gap-5" aria-hidden>
          {columns.map((col, c) => (
            <div key={c} className={`ap-col flex w-[9rem] shrink-0 flex-col gap-4 sm:w-[11rem] sm:gap-5 lg:w-[12.5rem] ${c % 2 ? "mt-[6rem]" : ""}`}>
              {[...col, ...col.slice(0, 2)].map((s, i) => {
                const sc = screen(s.path);
                return (
                  <div key={`${s.path}-${i}`} className="overflow-hidden rounded-[1.4rem] ring-1 ring-white/12 shadow-[0_1.5rem_3rem_-1.5rem_rgba(0,0,0,0.7)]" style={{ background: sc.bg }}>
                    <Image src={sc.src} alt="" width={472} height={1023} sizes="12.5rem" className="block w-full" />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="relative pb-20 text-center lg:pb-28">
        <Link href="/work/apps/" className="rv group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[0.9rem] font-medium text-ink transition-colors hover:bg-[#ffe3d1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          Browse the three apps
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </section>
  );
}

/* ---------- features ---------- */

const featureIcons: Record<string, LucideIcon> = { key: KeyRound, cart: ShoppingCart, truck: Truck, search: Search, map: MapPinned, offline: CloudOff, calendar: CalendarDays, sparkles: Sparkles, moon: Moon };

export function AppsFeatures() {
  return (
    <section aria-labelledby="ap-feat" className="py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-[40rem]">
          <p className={`${eyebrow} text-brand`}>Features</p>
          <h2 id="ap-feat" className={`${h2} mt-3`}>{appsFeatures.title}</h2>
          <p className="rv mt-4 text-[0.95rem] text-muted">{appsFeatures.line}</p>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[1.75rem] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
          {appsFeatures.items.map((f) => {
            const I = featureIcons[f.icon];
            return (
              <li key={f.title} className="rv flex gap-4 bg-white p-6 lg:p-7">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#fdeee4] text-brand"><I className="size-5" aria-hidden /></span>
                <div>
                  <h3 className="text-[1.02rem] font-semibold">{f.title}</h3>
                  <p className="mt-1 text-[0.9rem] text-muted">{f.line}</p>
                  <p className="mt-2 text-[0.76rem] font-medium text-ink/50">In {f.app}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- one codebase ---------- */

export function AppsPlatforms() {
  const p = appsPlatforms;
  return (
    <section aria-labelledby="ap-plat" className="pb-20 lg:pb-28">
      <div className="container-page">
        <div className="relative grid gap-12 overflow-hidden rounded-[2.25rem] bg-[linear-gradient(160deg,#f1f3f6,#e2e6ec)] p-6 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:p-14">
          <div>
            <p className={`${eyebrow} text-brand`}>{p.eyebrow}</p>
            <h2 id="ap-plat" className={`${h2} mt-3`}>{p.title}</h2>
            <p className="rv mt-4 text-[0.98rem] text-ink/70">{p.line}</p>
            <ul className="mt-8 flex flex-col gap-5">
              {p.points.map((x) => (
                <li key={x.title} className="rv flex gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white"><Check className="size-3.5" strokeWidth={3.2} aria-hidden /></span>
                  <div>
                    <h3 className="text-[1rem] font-semibold">{x.title}</h3>
                    <p className="mt-0.5 text-[0.9rem] text-muted">{x.line}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="sv-stage rv relative mx-auto flex w-full max-w-[36rem] items-end justify-center gap-3 sm:gap-6">
            {[
              { label: "iPhone", el: <IPhone path={p.screen} alt="The same app on an iPhone" sizes="12rem" /> },
              { label: "Android", el: <Android path={p.screen} alt="The same app on an Android phone" sizes="13rem" /> },
              { label: "Web app", el: <Android path={p.screen} alt="The same app as a web app in a phone browser" sizes="12rem" url="yourapp.com" /> },
            ].map((d, i) => (
              <figure key={d.label} data-depth={i === 1 ? "0.5" : "0.9"} className={`flex flex-col items-center ${i === 1 ? "w-[36%]" : "mb-6 w-[30%]"}`}>
                <div className="w-full">{d.el}</div>
                <figcaption className="mt-4 rounded-full bg-white px-3 py-1 text-[0.78rem] font-medium ring-1 ring-line">{d.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
