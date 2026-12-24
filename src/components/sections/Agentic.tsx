import type { Dictionary } from "@/lib/i18n";
import { Counter } from "../ui/Counter";
import { MaskLines, Reveal } from "../ui/Reveal";

/** Fanned data lines for the band's ground, drawn once on the server. */
const LINES = Array.from({ length: 16 }, (_, i) => {
  const a = 420 + i * 16;
  const b = 250 + i * 26;
  const c = 560 - i * 12;
  const d = 90 + i * 34;
  return `M-40 ${a} C 380 ${b}, 820 ${c}, 1480 ${d}`;
});

/**
 * Straight under the banner, the outcomes that back it up. The indigo band
 * now has depth (Round 3): a radial indigo-to-deep-violet ground, a soft
 * amber glow and a lavender one, a dot grid fading out from the top corner
 * and fanned data lines. The three metrics sit on one frosted panel, large
 * light numerals divided by hairlines, each led by an amber label. The
 * ground mirrors in RTL.
 */
export function Agentic({ t: agentic }: { t: Dictionary["agentic"] }) {
  return (
    <section
      id="agentic"
      className="noise relative isolate overflow-hidden bg-signal-deep text-white"
    >
      {/* Ground: indigo lifting to a lighter violet in the top end corner */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(115%_135%_at_100%_0%,#5b55c2_0%,#3d3887_40%,#2b2769_74%,#1c1950_100%)] rtl:bg-[radial-gradient(115%_135%_at_0%_0%,#5b55c2_0%,#3d3887_40%,#2b2769_74%,#1c1950_100%)]"
      />
      {/* Two soft glows: amber low at the start, lavender high at the end */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 -start-40 -z-10 h-[560px] w-[560px] rounded-full bg-accent/20 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 end-[8%] -z-10 h-[480px] w-[480px] rounded-full bg-[#9a95e0]/35 blur-[120px]"
      />
      {/* Dot grid, only near the top end corner */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1.3px)] bg-[size:24px_24px] [mask-image:radial-gradient(55%_65%_at_88%_12%,#000_0%,transparent_100%)] rtl:[mask-image:radial-gradient(55%_65%_at_12%_12%,#000_0%,transparent_100%)]"
      />
      {/* Fanned data lines, brightening towards the end side */}
      <svg
        aria-hidden
        viewBox="0 0 1440 640"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full rtl:-scale-x-100"
      >
        <defs>
          <linearGradient id="agentic-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.45" stopColor="#c9c6f2" stopOpacity="0.1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.26" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#agentic-line)" strokeWidth="1">
          {LINES.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </svg>

      <div className="container-x relative py-24 md:py-32">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <Reveal>
              <span className="pill-outline border-white/40 bg-white/[0.06] text-white backdrop-blur-sm">
                {agentic.pill}
              </span>
            </Reveal>
            <MaskLines
              as="h2"
              className="display t-h2 mt-7 font-light"
              lines={[agentic.heading]}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="lede max-w-[46ch] text-white/80">{agentic.line}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid overflow-hidden rounded-3xl border border-white/15 bg-white/[0.05] shadow-[0_40px_80px_-50px_rgba(8,6,40,0.9)] backdrop-blur-md md:mt-20 md:grid-cols-3">
          {agentic.metrics.map((m, i) => (
            <Reveal
              key={m.label}
              delay={0.08 * i}
              className={`px-7 py-9 md:px-10 md:py-11 ${
                i > 0 ? "border-t border-white/15 md:border-s md:border-t-0" : ""
              }`}
            >
              <p className="label text-accent">{m.prefix}</p>
              <p className="display t-num mt-3 font-light">
                <Counter to={m.value} suffix={m.suffix} />
              </p>
              <p className="mt-4 text-[16px] text-white/85">{m.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
