import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-12 md:pb-40 md:pt-20">
      {/* Atmospheric honey glow, top-right */}
      <div className="honey-glow" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Section marker */}
        <Reveal>
          <div className="mb-16 flex items-baseline gap-6 text-xs uppercase tracking-[0.2em] text-cream-muted md:mb-24">
            <span>00</span>
            <span className="h-px w-12 bg-cream-subtle" />
            <span>A private network</span>
          </div>
        </Reveal>

        {/* Headline — serif on dark, honey italic for the emphasis word */}
        <Reveal>
          <h1 className="font-display text-[2.75rem] font-light leading-[1.02] tracking-tighter text-cream sm:text-6xl md:text-7xl lg:text-[7.5rem]">
            Book time with
            <br />
            <span className="italic text-honey">the people</span> you&apos;d
            <br />
            never reach.
          </h1>
        </Reveal>

        {/* Supporting line */}
        <Reveal>
          <p className="mt-10 max-w-xl text-base leading-relaxed text-cream-300 md:mt-14 md:text-lg">
            A founder in Tokyo. A novelist in Lisbon. A chef who cooks for
            three presidents. Supperclub is where they keep office hours.
          </p>
        </Reveal>

        {/* CTAs */}
        <Reveal>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-16">
            <a
              href="#waitlist"
              className="cta group relative inline-flex items-center justify-center rounded-full bg-honey px-8 py-4 text-sm font-medium tracking-wide text-obsidian transition-transform duration-500 hover:scale-[1.02]"
            >
              <span className="cta-label relative z-10">
                Request an invitation
              </span>
            </a>
            <a
              href="#what"
              className="group inline-flex items-center gap-2 text-sm text-cream-300 transition-colors hover:text-cream"
            >
              <span className="border-b border-cream-subtle pb-0.5 transition-colors group-hover:border-cream">
                See how it works
              </span>
              <span
                aria-hidden="true"
                className="transition-transform duration-500 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </Reveal>
      </div>

      {/* Scroll hint */}
      <Reveal>
        <div className="mx-auto mt-24 flex max-w-[1400px] items-end justify-end px-6 md:mt-40 md:px-12">
          <div className="flex items-baseline gap-6 text-[10px] uppercase tracking-[0.25em] text-cream-subtle">
            <span>Scroll</span>
            <span className="h-px w-16 bg-cream-subtle" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
