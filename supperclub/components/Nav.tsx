import Link from "next/link";
import Image from "next/image";

export default function Nav() {
  return (
    <header className="relative z-20">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 md:px-12 md:py-8">
        {/* Logo — the real wordmark, in honey yellow */}
        <Link href="/" aria-label="Supperclub" className="block">
          <Image
            src="/logo.png"
            alt="Supperclub"
            width={180}
            height={40}
            priority
            className="h-6 w-auto md:h-7"
          />
        </Link>

        {/* Live indicator */}
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-cream-muted">
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-honey breath" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-honey" />
          </span>
          <span className="hidden sm:inline">Invitations open</span>
          <span className="sm:hidden">Open</span>
        </div>
      </nav>
    </header>
  );
}
