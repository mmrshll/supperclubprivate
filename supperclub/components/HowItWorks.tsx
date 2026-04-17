import Reveal from "./Reveal";

const steps = [
  {
    n: "I",
    title: "Set your hours",
    body: "A calendar. The windows you're willing to be reached.",
  },
  {
    n: "II",
    title: "Name your price",
    body: "Fifteen minutes, an hour, a long walk. Your rate, your call.",
  },
  {
    n: "III",
    title: "Talk",
    body: "Requests land in your inbox. Accept the ones you want. Connect when it's time.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="relative border-t border-cream-subtle/30 py-24 md:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal>
          <div className="mb-16 flex items-baseline gap-6 text-xs uppercase tracking-[0.2em] text-cream-muted md:mb-24">
            <span>02</span>
            <span>How it works</span>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="mb-20 max-w-3xl font-display text-4xl font-light leading-[1.1] tracking-tight text-cream sm:text-5xl md:mb-28 md:text-6xl">
            Three steps. No onboarding wizard.
          </h2>
        </Reveal>

        <Reveal stagger className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.n} className="group">
              {/* Honey roman numeral — the brand moment */}
              <div className="font-display text-5xl font-light italic text-honey md:text-6xl">
                {step.n}
              </div>
              {/* Thin rule extends on hover */}
              <div className="mt-6 h-px w-12 bg-cream transition-all duration-500 group-hover:w-24 group-hover:bg-honey" />
              <h3 className="mt-8 font-display text-2xl font-normal tracking-tight text-cream md:text-3xl">
                {step.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-cream-300">
                {step.body}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
