import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhatIs from "@/components/WhatIs";
import HowItWorks from "@/components/HowItWorks";
import UseCases from "@/components/UseCases";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Nav />
      <Hero />
      <WhatIs />
      <HowItWorks />
      <UseCases />
      <Waitlist />
      <Footer />
    </main>
  );
}
