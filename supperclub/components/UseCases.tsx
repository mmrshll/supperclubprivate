import Reveal from "./Reveal";

const entries = [
  {
    role: "A venture investor",
    context: "On fundraising, seed stage",
    rate: "from $200 / 30 min",
  },
  {
    role: "A Michelin-starred chef",
    context: "On building a menu",
    rate: "from $150 / 30 min",
  },
  {
    role: "A bestselling novelist",
    context: "On finishing the draft",
    rate: "from $180 / hour",
  },
  {
    role: "A former head of state's advisor",
    context: "On reading the room",
    rate: "by request",
  },
  {
    role: "A working therapist",
    context: "On the conversation you've been avoiding",
    rate: "from $120 / hour",
  },
  {
    role: "Someone you'd like to meet",
    context: "On whatever matters to you",
    rate: "they decide",
  },
];

export default function UseCases() {
  return (
    <section
      id="people"
      className="relative border-t border-cream-subtle/30 py-24 md:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal>
          <div className="mb-16 flex items-baseline gap-6 text-xs uppercase tracking-[0.2em] text-cream-muted md:mb-24">
            <span>03</span>
            <span>A partial list</span>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="mb-16 max-w-3xl font-display text-4xl font-light leading-[1.1] tracking-tight text-cream sm:text-5xl md:mb-24 md:text-6xl">
            The kind of people
            <br />
            <span className="italic text-honey">keeping hours</span>.
          </h2>
        </Reveal>

        {/* List — rows with subtle honey tint on hover */}
        <div className="border-t border-cream/10">
          {entries.map((e, i) => (
            <Reveal key={i}>
              <article className="group grid grid-cols-12 items-baseline border-b border-cream/10 py-6 transition-colors hover:bg-honey/[0.04] md:py-8">
                <span className="col-span-1 font-display text-sm italic text-cream-subtle md:text-base">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="col-span-11 font-display text-xl font-normal tracking-tight text-cream transition-colors group-hover:text-honey md:col-span-5 md:text-2xl">
                  {e.role}
                </h3>

                <p className="col-span-11 col-start-2 mt-2 text-sm italic text-cream-muted md:col-span-4 md:col-start-auto md:mt-0 md:text-base">
                  {e.context}
                </p>

                <p className="col-span-11 col-start-2 mt-2 text-xs uppercase tracking-[0.15em] text-cream-subtle md:col-span-2 md:col-start-auto md:mt-0 md:text-right">
                  {e.rate}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-12 max-w-xl text-sm italic text-cream-muted md:mt-16">
            And the reverse: you, setting the hours. You, naming the price.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
