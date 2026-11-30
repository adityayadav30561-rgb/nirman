"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";

/*
 * Motion that only the app development page has (docs/sections/p1b-apps.md).
 * The page is also inside ServiceMotion (gs-hide, .rv, [data-depth], steps).
 * - Hero (.ap-fan-*): the three phones start stacked in the middle and fan
 *   out once on load; the feature chips (.ap-chip) pop in after them and
 *   then float gently.
 * - Screen wall (.ap-col): columns of screens move up and down against each
 *   other as the page scrolls (scrubbed).
 * Reduced motion: nothing runs; everything is in its final place.
 */
export function AppsMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        const tl = gsap.timeline({ delay: 0.25, defaults: { ease: "power3.out" } });
        tl.from(q(".ap-fan-c"), { y: 40, scale: 0.94, duration: 0.9 }, 0)
          .from(q(".ap-fan-l"), { xPercent: 55, rotation: 9, scale: 0.9, duration: 1.1 }, 0.15)
          .from(q(".ap-fan-r"), { xPercent: -55, rotation: -9, scale: 0.9, duration: 1.1 }, 0.15)
          .from(q(".ap-chip"), { autoAlpha: 0, y: 14, scale: 0.92, duration: 0.55, stagger: 0.14, ease: "back.out(1.6)" }, 0.85);
        (q(".ap-chip") as HTMLElement[]).forEach((c, i) => {
          gsap.to(c, { y: i % 2 ? 7 : -7, duration: 2.6 + i * 0.4, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 1.6 + i * 0.3 });
        });

        (q(".ap-col") as HTMLElement[]).forEach((col, i) => {
          const up = i % 2 === 0;
          gsap.fromTo(col, { y: up ? 0 : -340 }, { y: up ? -340 : 0, ease: "none", scrollTrigger: { trigger: col.closest(".ap-wall"), start: "top bottom", end: "bottom top", scrub: 0.8 } });
        });
      });
    },
    { scope: ref },
  );
  return <div ref={ref}>{children}</div>;
}
