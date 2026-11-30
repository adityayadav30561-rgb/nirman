"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IPhone } from "@/components/apps/device";

/*
 * "From the first tap to a delivered order" (docs/sections/p1b-apps.md):
 * on wide screens the phone stays in view while the steps scroll past, and
 * its screen changes to the step being read (Framer Motion cross-fade;
 * instant under reduced motion). On phones every step shows its own screen.
 */
export function Story({ steps }: { steps: { path: string; title: string; text: string }[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div className="hidden lg:block">
        <div className="sticky top-[max(6rem,calc(50vh-20rem))]">
          <div className="relative mx-auto w-[18rem]">
            <div aria-hidden className="absolute top-1/2 left-1/2 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(242,107,43,0.22),transparent)]" />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={active} initial={reduce ? false : { opacity: 0, scale: 0.97, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, scale: 1.02 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="relative">
                <IPhone path={steps[active].path} alt={`Maharishi Ayurveda: ${steps[active].title}`} sizes="18rem" />
              </motion.div>
            </AnimatePresence>
            <ol aria-hidden className="absolute top-1/2 -right-8 flex -translate-y-1/2 flex-col gap-2">
              {steps.map((s, i) => <li key={s.path} className={`size-2 rounded-full transition-colors ${i === active ? "bg-brand" : "bg-ink/15"}`} />)}
            </ol>
          </div>
        </div>
      </div>
      <ol className="flex flex-col">
        {steps.map((s, i) => (
          <li
            key={s.path}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="flex flex-col gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 lg:min-h-[52vh] lg:justify-center lg:py-0"
          >
            <div className={`transition-opacity duration-300 lg:max-w-[30rem] ${i === active ? "lg:opacity-100" : "lg:opacity-40"}`}>
              <span className="text-[0.82rem] font-semibold text-brand tabular-nums">{String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
              <h3 className="mt-2 text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight font-semibold tracking-[-0.025em]">{s.title}</h3>
              <p className="mt-3 text-[1.05rem] leading-relaxed text-ink/75">{s.text}</p>
            </div>
            <div className="mx-auto w-[13rem] lg:hidden">
              <IPhone path={s.path} alt={`Maharishi Ayurveda: ${s.title}`} sizes="13rem" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
