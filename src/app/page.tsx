"use client";

import { Nav } from "@/components/nav";
import { Hero } from "@/components/sections/hero";
import { AboutIFM } from "@/components/sections/about-ifm";
import { ClubArchitect } from "@/components/sections/club-architect";
import { EconomyDashboard } from "@/components/sections/economy";
import { GenesisGallery } from "@/components/sections/gallery";
import { Competition } from "@/components/sections/competition";
import { GetApp } from "@/components/sections/get-app";
import { VisionSection } from "@/components/sections/vision";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { Reveal } from "@/components/ui/reveal";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-primary/30 overflow-x-hidden">
      <Nav />

      <div className="pt-20">
        <Hero />
        
        {/* Game Section */}
        <div id="game">
          <Reveal>
            <AboutIFM />
          </Reveal>
        </div>

        {/* Genesis Section */}
        <div id="genesis">
          <Reveal>
            <GenesisGallery />
          </Reveal>
        </div>

        {/* Economy Section */}
        <div id="economy">
          <Reveal>
            <EconomyDashboard />
          </Reveal>
        </div>

        {/* Competition Section */}
        <Reveal>
          <Competition />
        </Reveal>

        {/* Mobile App Section */}
        <Reveal>
          <GetApp />
        </Reveal>

        {/* Vision Section */}
        <div id="vision">
          <Reveal>
            <VisionSection />
          </Reveal>
        </div>

        {/* FAQ Section */}
        <Reveal>
          <FAQ />
        </Reveal>

        {/* Final CTA Section */}
        <Reveal>
          <FinalCTA />
        </Reveal>

        {/* Club Architect Section */}
        <Reveal>
          <ClubArchitect />
        </Reveal>
        
        <Footer />
      </div>
    </main>
  );
}
