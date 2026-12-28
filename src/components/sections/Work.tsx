import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import { Icon } from "../ui/Icon";
import { MaskLines, Reveal } from "../ui/Reveal";

/**
 * The showcase: no detail pages, no client names, no titles. Each card is a
 * clean white container: the product on a device in its own photoreal setting
 * (oil field, R&D workshop, lifted panels, tractor cab, phone + watch,
 * stage-lit laptop), then the sector in a deep purple capsule and the story.
 *
 * The cards deliberately skip the scroll reveal and lazy loading: a card that
 * waits at opacity 0 looks like a mock that failed to load.
 */
export function Work({ t: work }: { t: Dictionary["work"] }) {
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="label eyebrow">{work.tag}</p>
        </Reveal>
        <MaskLines
          as="h2"
          className="display t-h2 mt-5 max-w-[24ch] text-fg"
          lines={[work.heading]}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {work.items.map((c) => (
            <article
              key={c.chip}
              className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_28px_60px_-48px_rgba(43,39,105,0.5)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={c.image}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(min-width: 1216px) 350px, (min-width: 1024px) 31vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="flex flex-1 flex-col items-start p-6 md:p-7">
                <h3 className="chip bg-signal-deep px-3.5 py-1.5 text-white">{c.chip}</h3>
                <p className="mt-4 text-[15px] leading-[1.65] text-fg/80">{c.body}</p>
              </div>
            </article>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-col items-start gap-5 rounded-3xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <p className="display t-h3 text-fg">{work.cta.line}</p>
          <a href={work.cta.href} className="btn btn-dark">
            {work.cta.label}
            <Icon name="arrow-right" className="arrow h-4 w-4" strokeWidth={2} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
