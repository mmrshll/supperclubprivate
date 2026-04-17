import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-obsidian pb-12 pt-4 text-cream">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="h-px w-full bg-cream/10" />

        <div className="mt-16 flex flex-col items-start justify-between gap-12 md:flex-row md:items-end">
          {/* Logo as sign-off — large */}
          <div>
            <Image
              src="/logo.png"
              alt="Supperclub"
              width={600}
              height={130}
              className="h-16 w-auto md:h-24"
            />
            <p className="mt-6 text-xs uppercase tracking-[0.25em] text-cream/40">
              Launching soon
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 text-xs uppercase tracking-[0.2em] text-cream/40 md:items-end">
            <p>&copy; {new Date().getFullYear()} Supperclub</p>
            <p className="italic normal-case tracking-normal text-cream/30">
              A quieter way to meet the people you&apos;d never reach.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
