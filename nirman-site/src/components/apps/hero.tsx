import Link from "next/link";
import { Check, ChevronRight, CloudOff, KeyRound, PackageCheck, type LucideIcon } from "lucide-react";
import { Android, IPhone } from "@/components/apps/device";
import { AccentTitle, heroGrid } from "@/components/services/service-hero";
import { Ticker } from "@/components/services/service-motion";
import { appsHero } from "@/content/apps-page";
import type { ServicePage } from "@/content/service-pages";

/*
 * App development hero (docs/sections/p1b-apps.md, variant A): ink band,
 * copy on the left; on the right three real app screens in iPhone and
 * Android frames, fanned out, with three feature chips. The stage is a
 * container, so the whole picture scales down on phones like an image.
 * Motion: apps-motion.tsx (.ap-fan-*, .ap-chip) and service-motion.tsx
 * (gs-hide, [data-depth]). Wrappers carry position and depth; the inner
 * .ap-fan-* element is the one the load animation moves.
 */

const icons: LucideIcon[] = [KeyRound, PackageCheck, CloudOff];
const chipAt = ["top-[20%] -left-[2%] sm:-left-[4%]", "top-[50%] -right-[2%] sm:-right-[4%]", "bottom-[11%] left-[3%]"];

export function AppsHero({ s }: { s: ServicePage }) {
  const p = appsHero.phones;
  return (
    <section aria-labelledby="svc-title" className="relative overflow-hidden bg-band text-white">
      <div aria-hidden className={`absolute inset-0 ${heroGrid} [mask-image:radial-gradient(ellipse_at_72%_40%,black,transparent_72%)]`} />
      <div className="container-page relative grid items-center gap-10 pt-12 pb-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-10 lg:pt-16 lg:pb-20">
        <div className="max-w-[36rem]">
          <nav aria-label="Breadcrumb" className="gs-hide">
            <ol className="flex items-center gap-1.5 text-[0.8rem] text-white/60">
              <li><Link href="/services/" className="inline-flex min-h-11 items-center hover:text-white">Services</Link></li>
              <li aria-hidden><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="text-white">{s.name}</li>
            </ol>
          </nav>
          <p className="gs-hide mt-2 text-[0.78rem] font-semibold tracking-[0.08em] text-[#ff9a62] uppercase">{s.eyebrow}</p>
          <h1 id="svc-title" className="gs-hide mt-3 text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
            <AccentTitle title={s.title} accent={s.accent} />
          </h1>
          <p className="gs-hide mt-6 text-[1.05rem] text-white/75">{s.line}</p>
          <div className="gs-hide mt-8 flex flex-wrap items-center gap-3">
            <a href="#quote" className="inline-flex h-13 items-center rounded-full bg-white px-8 text-[0.95rem] font-medium text-ink transition-colors hover:bg-[#ffe3d1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Get a quote
            </a>
            <Link href="/work/apps/" className="inline-flex h-13 items-center rounded-full px-6 text-[0.95rem] font-medium text-white ring-1 ring-white/30 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              See the apps we built
            </Link>
          </div>
          <ul className="gs-hide mt-8 flex flex-wrap gap-2">
            {s.points.map((x) => (
              <li key={x} className="flex items-center gap-1.5 rounded-full bg-white/8 px-3.5 py-1.5 text-[0.8rem] text-white/90 ring-1 ring-white/12">
                <Check className="size-3.5 shrink-0 text-[#ff9a62]" strokeWidth={3} aria-hidden />
                {x}
              </li>
            ))}
          </ul>
        </div>

        <div className="gs-hide sv-stage @container relative mx-auto aspect-square w-full max-w-[34rem]">
          <div aria-hidden className="absolute top-1/2 left-1/2 size-[88cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(242,107,43,0.35),transparent)]" />
          <div data-depth="0.9" className="absolute top-[10.3cqw] left-[4%] w-[36.8cqw] -rotate-[9deg]">
            <div className="ap-fan-l"><Android path={p.left} alt="Event Intelligence India home screen on an Android phone" sizes="(min-width: 1024px) 13rem, 37vw" priority /></div>
          </div>
          <div data-depth="0.9" className="absolute top-[10.3cqw] right-[4%] w-[36.8cqw] rotate-[9deg]">
            <div className="ap-fan-r"><IPhone path={p.right} alt="Maharishi Ayurveda home screen on an iPhone" sizes="(min-width: 1024px) 13rem, 37vw" priority /></div>
          </div>
          <div data-depth="0.4" className="absolute top-0 left-1/2 z-10 w-[44cqw] -translate-x-1/2">
            <div className="ap-fan-c"><IPhone path={p.centre} alt="Toys Cartel home screen on an iPhone" sizes="(min-width: 1024px) 15rem, 45vw" priority /></div>
          </div>
          {appsHero.chips.map((c, i) => {
            const I = icons[i];
            return (
              <span key={c} className={`ap-chip absolute z-20 flex items-center gap-2 rounded-2xl bg-white/95 px-3 py-2 text-[0.74rem] font-medium text-ink shadow-[0_1.5rem_3rem_-1rem_rgba(0,0,0,0.6)] backdrop-blur sm:px-3.5 sm:py-2.5 sm:text-[0.8rem] ${chipAt[i]}`}>
                <span className="grid size-7 place-items-center rounded-lg bg-[#fdeee4] text-brand"><I className="size-4" aria-hidden /></span>
                {c}
              </span>
            );
          })}
        </div>
      </div>
      <Ticker className="relative border-t border-white/10 py-4">
        {s.included.map((x) => (
          <span key={x.title} className="flex items-center gap-6 pr-6 text-[0.9rem] whitespace-nowrap text-white/70">
            {x.title}
            <span aria-hidden className="size-1.5 rounded-full bg-[#ff9a62]" />
          </span>
        ))}
      </Ticker>
    </section>
  );
}
