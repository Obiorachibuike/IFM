
"use client";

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
import { useWaitlist } from "@/components/waitlist-context";
import { Reveal } from "@/components/ui/reveal";

export default function Home() {
  const { openWaitlist } = useWaitlist();

  return (
    <main className="min-h-screen selection:bg-primary/30 overflow-x-hidden">
      {/* Navbar matching screenshot */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/5">
        <div className="container px-4 mx-auto h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded bg-[#1A1A1A] border border-white/10 flex items-center justify-center">
              <span className="text-[10px] font-bold text-primary">IFM</span>
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-[8px] text-muted-foreground uppercase tracking-[0.2em]">Official</span>
              <span className="text-xs font-bold tracking-tight">Invincible FM</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <a href="#" className="text-xs font-semibold text-primary">Home</a>
            <a href="#game" className="text-xs font-semibold text-white/70 hover:text-white transition-colors">Game</a>
            <a href="#genesis" className="text-xs font-semibold text-white/70 hover:text-white transition-colors">Genesis</a>
            <a href="#economy" className="text-xs font-semibold text-white/70 hover:text-white transition-colors">Token</a>
            <a href="#" className="text-xs font-semibold text-white/70 hover:text-white transition-colors">About</a>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={openWaitlist}
              className="hidden sm:block px-4 py-2 text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all"
            >
              Genesis
            </button>
            <button 
              onClick={openWaitlist}
              className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider bg-primary text-black rounded-full hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(232,139,23,0.3)]"
            >
              Join Waitlist
            </button>
          </div>
        </div>
      </nav>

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
      <Reveal>
        <VisionSection />
      </Reveal>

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
    </main>
  );
}
