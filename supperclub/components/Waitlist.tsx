"use client";

import { useState, FormEvent } from "react";
import Reveal from "./Reveal";

type FormState = "idle" | "submitting" | "success" | "error";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<FormState>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || state === "submitting") return;

    setState("submitting");

    try {
      // Swap this for your real endpoint (Resend, Vercel KV, Airtable...).
      // await fetch("/api/waitlist", { method: "POST", body: JSON.stringify({ email }) });
      await new Promise((r) => setTimeout(r, 800));
      setState("success");
    } catch {
      setState("error");
    }
  }

  return (
    <section
      id="waitlist"
      className="relative overflow-hidden border-t border-cream-subtle/30 bg-honey py-24 text-obsidian md:py-40"
    >
      {/* Subtle warm atmosphere inside the section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(255, 226, 138, 0.6) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal>
          <div className="mb-16 flex items-baseline gap-6 text-xs uppercase tracking-[0.2em] text-obsidian/60 md:mb-24">
            <span>04</span>
            <span>Early access</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <Reveal>
              <h2 className="font-display text-4xl font-light leading-[1.05] tracking-tighter text-obsidian sm:text-5xl md:text-7xl">
                Invitations are
                <br />
                <span className="italic">rolling out</span>.
              </h2>
            </Reveal>
            <Reveal>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-obsidian/80 md:mt-12 md:text-lg">
                Leave your email. We&apos;re letting people in a few at a time.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-5 md:pt-4">
            <Reveal>
              {state === "success" ? (
                <SuccessMessage />
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <label
                    htmlFor="email"
                    className="mb-4 block text-xs uppercase tracking-[0.2em] text-obsidian/60"
                  >
                    Your email
                  </label>

                  <div className="group relative flex items-center border-b border-obsidian/30 transition-colors focus-within:border-obsidian">
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@somewhere.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={state === "submitting"}
                      className="w-full bg-transparent py-4 text-lg font-light tracking-tight text-obsidian placeholder:text-obsidian/30 focus:outline-none md:text-xl"
                    />
                    <button
                      type="submit"
                      disabled={state === "submitting" || !email}
                      aria-label="Join the waitlist"
                      className="ml-4 flex-shrink-0 text-obsidian transition-all duration-500 hover:translate-x-1 disabled:opacity-30 disabled:hover:translate-x-0"
                    >
                      {state === "submitting" ? (
                        <Spinner />
                      ) : (
                        <span aria-hidden className="text-2xl">
                          →
                        </span>
                      )}
                    </button>
                  </div>

                  <p className="mt-4 text-xs italic text-obsidian/50">
                    {state === "error"
                      ? "Something went sideways. Try again?"
                      : "No spam. No newsletter. Just an invitation when it's your turn."}
                  </p>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function SuccessMessage() {
  return (
    <div className="py-2" aria-live="polite">
      <p className="font-display text-2xl font-light italic text-obsidian md:text-3xl">
        You&apos;re on the list.
      </p>
      <p className="mt-4 text-sm text-obsidian/70">
        We&apos;ll be in touch. Don&apos;t wait by the door.
      </p>
    </div>
  );
}

function Spinner() {
  return (
    <svg
      className="h-5 w-5 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="2"
        strokeOpacity="0.25"
      />
      <path
        d="M22 12a10 10 0 0 1-10 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
