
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
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Home() {
  const { openWaitlist } = useWaitlist();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#", active: true },
    { name: "Game", href: "#game" },
    { name: "Genesis", href: "#genesis" },
    { name: "Token", href: "#economy" },
    { name: "About", href: "#vision" },
  ];

  return (
    <main className="min-h-screen selection:bg-primary/30 overflow-x-hidden">
      {/* Redesigned Navigation to match screenshot */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5 h-20">
        <div className="container px-4 mx-auto h-full flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-[#1A1A1A] border border-primary/20 flex items-center justify-center shadow-lg">
              <span className="text-xs font-black text-primary tracking-tight">IFM</span>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-[8px] text-white/40 uppercase tracking-[0.3em] font-black leading-none mb-1">Official</span>
              <span className="text-sm font-bold tracking-tight text-white leading-none">Invincible FM</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  "text-[11px] font-bold uppercase tracking-[0.2em] transition-colors",
                  link.active ? "text-primary" : "text-white/60 hover:text-white"
                )}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-3">
              <button 
                onClick={openWaitlist}
                className="px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all text-white"
              >
                Genesis
              </button>
              <button 
                onClick={openWaitlist}
                className="px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] bg-primary text-black rounded-full hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(232,139,23,0.3)]"
              >
                Join Waitlist
              </button>
            </div>
            
            {/* Mobile Menu Trigger */}
            <button 
              className="lg:hidden p-2 text-white/60 hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-[#0A0A0A] border-b border-white/10 p-6 animate-in slide-in-from-top duration-300">
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "text-xs font-bold uppercase tracking-[0.2em]",
                    link.active ? "text-primary" : "text-white/60"
                  )}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
                <button 
                  onClick={() => { openWaitlist(); setIsMobileMenuOpen(false); }}
                  className="w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] bg-white/5 border border-white/10 rounded-xl text-white"
                >
                  Genesis
                </button>
                <button 
                  onClick={() => { openWaitlist(); setIsMobileMenuOpen(false); }}
                  className="w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] bg-primary text-black rounded-xl"
                >
                  Join Waitlist
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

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
