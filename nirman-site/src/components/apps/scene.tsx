import { Android, IPhone } from "@/components/apps/device";

/*
 * App development artwork for places that show every service at once (the
 * /services/ hub and the About page): three of our real apps in phone
 * frames, fanned. Scales with its container like the other service scenes.
 */
export function AppsScene({ className = "" }: { className?: string }) {
  return (
    <div className={`@container ${className}`}>
      <div aria-hidden className="relative aspect-[10/8] select-none">
        <div data-depth="0.4" className="absolute top-[12%] left-[6%] w-[27%] -rotate-[9deg]"><Android path="app-events/01-home" alt="" sizes="12rem" /></div>
        <div data-depth="0.4" className="absolute top-[12%] right-[6%] w-[27%] rotate-[9deg]"><IPhone path="app-ayurveda/07-home" alt="" sizes="12rem" /></div>
        <div data-depth="0.8" className="absolute top-[2%] left-1/2 w-[32%] -translate-x-1/2"><IPhone path="app-toys/04-home" alt="" sizes="14rem" /></div>
      </div>
    </div>
  );
}
