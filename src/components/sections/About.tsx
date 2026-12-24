import type { Dictionary } from "@/lib/i18n";
import { Icon } from "../ui/Icon";
import { MaskLines, Reveal } from "../ui/Reveal";
import { GradientLines } from "../visuals/GradientLines";

/** One glyph per story block, in copy order: track record, then evolution. */
const BLOCK_ICONS = ["award", "evolve"] as const;

/**
 * The trust section, made heavier in Round 3. Track record and vision on the
 * left, as white cards each led by a solid indigo icon tile; what Maqnah
 * brings on the right, as a deep indigo panel whose three strengths carry
 * bold indigo glyphs on amber tiles. The panel ends level with the left
 * column. On wide screens a bundle of gradient traces enters from the end
 * edge into the space above the panel (hidden on narrow screens, where it
 * would cross the copy).
 */
export function About({ t: about }: { t: Dictionary["about"] }) {
  const [lead, rest] = about.heading;

  return (
    <section id="about" className="relative overflow-hidden">
      <GradientLines className="pointer-events-none absolute end-0 top-24 hidden w-[44%] max-w-[760px] ltr:-scale-x-100 lg:block" />

      <div className="container-x relative grid gap-12 py-24 md:py-32 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-5">
          <div className="mb-4">
            <Reveal>
              <p className="label eyebrow">{about.tag}</p>
            </Reveal>
            <MaskLines
              as="h2"
              className="display t-h2 mt-5 text-fg"
              lines={[
                lead,
                <span key="rest" className="text-signal">
                  {rest}
                </span>,
              ]}
            />
          </div>

          {about.blocks.map((b, i) => (
            <Reveal key={b.title} delay={0.06 * i}>
              <div className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-6 shadow-[0_28px_60px_-44px_rgba(43,39,105,0.45)] sm:flex-row md:p-7">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(145deg,#4f49ad_0%,#2b2769_100%)] text-white shadow-[0_16px_30px_-16px_rgba(43,39,105,0.9)]">
                  <Icon name={BLOCK_ICONS[i] ?? "award"} className="h-7 w-7" strokeWidth={2} />
                </span>
                <div>
                  <h3 className="display text-[1.3rem] font-semibold leading-snug text-fg">
                    {b.title}
                  </h3>
                  <p className="mt-2.5 max-w-[58ch] text-[15.5px] leading-relaxed text-muted">
                    {b.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="lg:self-end">
          <div className="noise relative isolate overflow-hidden rounded-[2rem] bg-signal-deep p-7 text-white shadow-[0_44px_90px_-50px_rgba(28,25,80,0.95)] md:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_120%_at_100%_0%,#5b55c2_0%,#3d3887_46%,#2b2769_100%)] rtl:bg-[radial-gradient(120%_120%_at_0%_0%,#5b55c2_0%,#3d3887_46%,#2b2769_100%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-32 -start-24 -z-10 h-72 w-72 rounded-full bg-accent/25 blur-[90px]"
            />
            <h3 className="display t-h3 border-b border-white/15 pb-5">
              {about.strengthsHeading}
            </h3>
            <ul>
              {about.strengths.map((s, i) => (
                <Reveal
                  as="li"
                  key={s.title}
                  delay={0.05 * i}
                  className="flex gap-5 border-b border-white/15 py-6 last:border-b-0 last:pb-0"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(145deg,#ffd391_0%,#f2a53a_100%)] text-signal-deep shadow-[0_16px_32px_-16px_rgba(242,165,58,0.85)]">
                    <Icon name={s.icon} className="h-7 w-7" strokeWidth={2} />
                  </span>
                  <div className="pt-1">
                    <h4 className="text-[17px] font-semibold">{s.title}</h4>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-white/75">{s.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
