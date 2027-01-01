import { MotionProvider } from "@/components/MotionProvider";
import { AccessPass } from "@/components/sections/AccessPass";
import { Briefing } from "@/components/sections/Briefing";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { MatchIntel } from "@/components/sections/MatchIntel";
import { Mission } from "@/components/sections/Mission";
import { Navbar } from "@/components/sections/Navbar";
import { Venue } from "@/components/sections/Venue";

export default function Home() {
  return (
    <MotionProvider>
      <div className="flex flex-1 flex-col bg-ink text-blush">
        <Navbar />
        <main>
          <Hero />
          <Briefing />
          <Mission />
          <MatchIntel />
          <Venue />
          <AccessPass />
          <Faq />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
