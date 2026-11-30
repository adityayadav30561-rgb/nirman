import Image from "next/image";
import { screenColours } from "@/content/app-screen-colours";

/*
 * Phone frames for the app development page (docs/sections/p1b-apps.md),
 * drawn in code around the real screenshots of apps we built
 * (public/images/work/app-*). Two models:
 * - IPhone: titanium rim, black bezel, Dynamic Island, side buttons.
 * - Android: thinner uniform bezel, punch-hole camera, gesture bar.
 * Above each screenshot a status bar (9:41, signal, wifi, battery) in the
 * screen's own top colour (content/app-screen-colours.ts), so the screenshot
 * is never covered. A soft glass reflection sits on top.
 * Every size is in cqw of the frame, so a phone scales like an image: give it
 * a width (class), the height follows.
 */

/** "app-ayurveda/07-home" -> its image, status colour and whether the status text should be light. */
export function screen(path: string) {
  const bg = screenColours[path] ?? "#ffffff";
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(bg.slice(i, i + 2), 16));
  return { src: `/images/work/${path}.webp`, bg, light: 0.299 * r + 0.587 * g + 0.114 * b < 140 };
}

function StatusBar({ light, android = false }: { light: boolean; android?: boolean }) {
  const ink = light ? "#ffffff" : "#0b0c0e";
  return (
    <div aria-hidden className={`absolute inset-x-0 top-0 flex items-center justify-between ${android ? "h-[9cqw] px-[6cqw]" : "h-[11cqw] px-[8.5cqw]"}`} style={{ color: ink }}>
      <span className={`font-semibold tracking-[-0.02em] tabular-nums ${android ? "text-[3.6cqw]" : "pt-[0.6cqw] text-[4.1cqw]"}`}>9:41</span>
      <span className={`flex items-center gap-[1.3cqw] ${android ? "" : "pt-[0.6cqw]"}`}>
        <svg viewBox="0 0 17 11" className="h-[2.6cqw]" fill={ink}><rect x="0" y="7" width="3" height="4" rx="0.8" /><rect x="4.6" y="5" width="3" height="6" rx="0.8" /><rect x="9.2" y="2.6" width="3" height="8.4" rx="0.8" /><rect x="13.8" y="0" width="3" height="11" rx="0.8" /></svg>
        <svg viewBox="0 0 15 11" className="h-[2.6cqw]" fill={ink}><path d="M7.5 2.2c2.2 0 4.2.9 5.7 2.3l1.1-1.1A9.6 9.6 0 0 0 7.5.6 9.6 9.6 0 0 0 .7 3.4l1.1 1.1A8 8 0 0 1 7.5 2.2Zm0 3.2c1.3 0 2.5.5 3.4 1.3l1.1-1.1a6.4 6.4 0 0 0-9 0l1.1 1.1c.9-.8 2.1-1.3 3.4-1.3Zm0 3.2c.5 0 .9.2 1.2.5L7.5 10.3 6.3 9.1c.3-.3.7-.5 1.2-.5Z" /></svg>
        <svg viewBox="0 0 26 12" className="h-[2.7cqw]"><rect x="0.6" y="0.6" width="22" height="10.8" rx="3.2" fill="none" stroke={ink} strokeOpacity="0.4" strokeWidth="1.2" /><rect x="2.3" y="2.3" width="16.5" height="7.4" rx="1.8" fill={ink} /><path d="M24.2 4.1v3.8c.8-.3 1.3-1 1.3-1.9s-.5-1.6-1.3-1.9Z" fill={ink} fillOpacity="0.45" /></svg>
      </span>
    </div>
  );
}

type PhoneProps = { path: string; alt: string; className?: string; sizes?: string; priority?: boolean; shadow?: boolean };
type AndroidProps = PhoneProps & { /** show the screen as a web app in a browser, with this address in the bar */ url?: string };

/** iPhone-style frame around the screen at `path` ("app-toys/04-home"). */
export function IPhone({ path, alt, className = "", sizes = "20rem", priority = false, shadow = true }: PhoneProps) {
  const s = screen(path);
  return (
    <div className={`@container relative aspect-[100/217.2] ${className}`}>
      {/* side buttons: action, volume up and down on the left, power on the right */}
      {[["-left-[0.9cqw] top-[19%] h-[5%]"], ["-left-[0.9cqw] top-[27%] h-[9%]"], ["-left-[0.9cqw] top-[38%] h-[9%]"], ["-right-[0.9cqw] top-[29%] h-[14%]"]].map(([c]) => (
        <span key={c} aria-hidden className={`absolute w-[1.6cqw] rounded-[0.8cqw] bg-[linear-gradient(90deg,#5b616b,#2a2e35_45%,#7a808a)] ${c}`} />
      ))}
      <div
        className="absolute inset-0 rounded-[16.5cqw] p-[1.1cqw]"
        style={{
          background: "linear-gradient(145deg,#8b919b 0%,#3a3f47 14%,#1b1e23 40%,#2c3038 62%,#6f757f 84%,#2a2d33 100%)",
          boxShadow: shadow ? "0 4.5cqw 9cqw -2cqw rgba(0,0,0,0.55), 0 1cqw 2cqw rgba(0,0,0,0.25), inset 0 0 0 0.25cqw rgba(255,255,255,0.18)" : "inset 0 0 0 0.25cqw rgba(255,255,255,0.18)",
        }}
      >
        <div className="size-full rounded-[15.4cqw] bg-[#050506] p-[3.4cqw]">
          <div className="relative size-full overflow-hidden rounded-[12.2cqw]" style={{ background: s.bg }}>
            <StatusBar light={s.light} />
            <Image src={s.src} alt={alt} width={472} height={1023} sizes={sizes} priority={priority} className="absolute inset-x-0 top-[11cqw] w-full" />
            <span aria-hidden className="absolute top-[2.7cqw] left-1/2 h-[8.6cqw] w-[30cqw] -translate-x-1/2 rounded-full bg-[#050506]">
              <span className="absolute top-1/2 right-[3cqw] size-[3cqw] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#2b3550,#0b0d14_60%)]" />
            </span>
            <span aria-hidden className="absolute bottom-[1.8cqw] left-1/2 h-[1.3cqw] w-[34cqw] -translate-x-1/2 rounded-full bg-[#0b0c0e]/80" />
            <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.04)_28%,transparent_42%)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Android-style frame (flat edges, punch-hole camera) around the screen at `path`. */
export function Android({ path, alt, className = "", sizes = "20rem", priority = false, shadow = true, url }: AndroidProps) {
  const s = screen(path);
  return (
    <div className={`@container relative aspect-[100/218] ${className}`}>
      {[["-right-[0.8cqw] top-[22%] h-[7%]"], ["-right-[0.8cqw] top-[33%] h-[13%]"]].map(([c]) => (
        <span key={c} aria-hidden className={`absolute w-[1.4cqw] rounded-[0.6cqw] bg-[linear-gradient(90deg,#3a3f47,#15171b)] ${c}`} />
      ))}
      <div
        className="absolute inset-0 rounded-[10cqw] p-[0.9cqw]"
        style={{
          background: "linear-gradient(160deg,#4a5059 0%,#1d2026 30%,#121418 70%,#3b4048 100%)",
          boxShadow: shadow ? "0 4.5cqw 9cqw -2cqw rgba(0,0,0,0.55), 0 1cqw 2cqw rgba(0,0,0,0.25), inset 0 0 0 0.2cqw rgba(255,255,255,0.12)" : "inset 0 0 0 0.2cqw rgba(255,255,255,0.12)",
        }}
      >
        <div className="size-full rounded-[9.2cqw] bg-[#050506] p-[2.4cqw]">
          <div className="relative size-full overflow-hidden rounded-[7.2cqw]" style={{ background: url ? "#ffffff" : s.bg }}>
            <StatusBar light={url ? false : s.light} android />
            {url && (
              <div aria-hidden className="absolute inset-x-0 top-[9cqw] flex h-[11cqw] items-center gap-[2cqw] bg-white px-[3.5cqw] shadow-[0_0.3cqw_0_rgba(0,0,0,0.06)]">
                <span className="flex h-[7.4cqw] flex-1 items-center gap-[1.6cqw] rounded-full bg-[#eef0f3] px-[3cqw] text-[3.3cqw] text-[#3c4043]">
                  <svg viewBox="0 0 12 14" className="h-[3cqw] shrink-0" fill="#5f6368"><path d="M6 0a3.5 3.5 0 0 0-3.5 3.5V6H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-.5V3.5A3.5 3.5 0 0 0 6 0Zm2 6H4V3.5a2 2 0 1 1 4 0V6Z" /></svg>
                  <span className="truncate">{url}</span>
                </span>
                <span className="grid size-[6cqw] shrink-0 place-items-center rounded-[1.4cqw] border-[0.5cqw] border-[#5f6368] text-[2.8cqw] font-semibold text-[#5f6368]">1</span>
              </div>
            )}
            <Image src={s.src} alt={alt} width={472} height={1023} sizes={sizes} priority={priority} className={`absolute inset-x-0 w-full ${url ? "top-[20cqw]" : "top-[9cqw]"}`} />
            <span aria-hidden className="absolute top-[2.6cqw] left-1/2 size-[4cqw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#2b3550,#050506_62%)] ring-[0.4cqw] ring-[#050506]" />
            <span aria-hidden className="absolute bottom-[1.6cqw] left-1/2 h-[1cqw] w-[26cqw] -translate-x-1/2 rounded-full bg-[#0b0c0e]/70" />
            <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_30%,transparent_45%)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
