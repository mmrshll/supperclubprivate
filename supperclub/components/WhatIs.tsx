import Reveal from "./Reveal";

export default function WhatIs() {
  return (
    <section
      id="what"
      className="relative border-t border-cream-subtle/30 py-24 md:py-40"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-8 md:px-12">
        <Reveal className="md:col-span-3">
          <div className="flex items-baseline gap-6 text-xs uppercase tracking-[0.2em] text-cream-muted">
            <span>01</span>
            <span>What it is</span>
          </div>
        </Reveal>

        <div className="md:col-span-8 md:col-start-5">
          <Reveal>
            <p className="font-display text-3xl font-light leading-[1.15] tracking-tight text-cream sm:text-4xl md:text-5xl">
              Time, on their terms and yours.
            </p>
          </Reveal>
          <Reveal>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-cream-300 md:mt-10 md:text-lg">
              Supperclub lets you book a window with someone worth talking to.
              No pitches. No formalities. Video, audio, or text. You choose
              who, when, and how long.
            </p>
          </Reveal>
          <Reveal>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream-300 md:text-lg">
              If your time is the thing others want, you can keep hours here
              too. Price it how you like.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
