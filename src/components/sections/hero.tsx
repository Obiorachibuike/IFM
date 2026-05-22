"use client";

import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import Image from "next/image";
import { useWaitlist } from "@/components/waitlist-context";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/reveal";

export function Hero() {
  const { openWaitlist } = useWaitlist();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image - Cinematic Player Portrait */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/seed/invincible-portrait/1920/1080"
          alt="Invincible FM Hero"
          fill
          className="object-cover object-center sm:object-[center_20%] opacity-70"
          priority
          data-ai-hint="football player"
        />
        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="container relative z-10 px-4 mx-auto">
        <div className="max-w-3xl">
          <StaggerContainer className="space-y-10">
            {/* Badge */}
            <StaggerItem>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A1A1A]/80 border border-white/10 backdrop-blur-xl shadow-2xl">
                <div className="size-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_12px_rgba(34,197,94,0.8)]" />
                <span className="text-[10px] font-black tracking-[0.2em] text-white uppercase">
                  Football Manager • Digital Ownership
                </span>
              </div>
            </StaggerItem>

            {/* Heading */}
            <StaggerItem>
              <h1 className="text-6xl md:text-8xl font-headline font-bold leading-[1.05] tracking-tight text-white">
                <span className="text-gradient">Build Your Club.</span><br />
                <span className="text-gradient-primary">Compete Globally.</span><br />
                <span className="text-gradient">Own Your Legacy.</span>
              </h1>
            </StaggerItem>

            {/* Description */}
            <StaggerItem>
              <p className="text-xl text-white/50 max-w-xl leading-relaxed font-medium">
                Invincible Football Manager is the next-generation platform
                combining football-first gameplay, digital ownership, competitive
                progression, and a full ecosystem economy.
              </p>
            </StaggerItem>

            {/* Action Buttons */}
            <StaggerItem>
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <Button 
                  onClick={openWaitlist}
                  className="h-16 px-10 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-full hover:bg-primary/90 transition-all shadow-[0_0_40px_rgba(232,139,23,0.3)] hover:shadow-[0_0_60px_rgba(232,139,23,0.5)] active:scale-95 group overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                  Join Waitlist
                </Button>
                <Button variant="outline" className="h-16 px-10 bg-white/5 border-white/10 backdrop-blur-xl text-white font-black uppercase tracking-[0.2em] rounded-full hover:bg-white/10 hover:border-white/20 transition-all group">
                  <Play className="size-5 mr-3 fill-white group-hover:scale-125 transition-transform" />
                  Explore Gameplay
                </Button>
              </div>
            </StaggerItem>

            {/* Stats Grid */}
            <StaggerItem>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16">
                {[
                  { label: "Genesis Tiers", value: "4" },
                  { label: "IFM Supply", value: "10B" },
                  { label: "Progression", value: "∞" },
                  { label: "Football-First", value: "1st" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white/[0.03] border border-white/5 backdrop-blur-xl p-8 rounded-3xl flex flex-col items-center justify-center text-center space-y-2 hover:bg-white/[0.06] hover:border-white/10 transition-all hover:-translate-y-2 group cursor-default">
                    <span className="text-3xl font-headline font-bold text-white group-hover:text-primary transition-colors">{stat.value}</span>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-black">{stat.label}</span>
                  </div>
                ))}
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>

      {/* Subtle Logo Watermark on right */}
      <Reveal direction="none" rotate={10} delay={1} className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 hidden xl:block pointer-events-none">
        <div className="size-[800px] border-[60px] border-white/20 rounded-full flex items-center justify-center p-32 animate-rotate-slow">
            <div className="size-full border-[30px] border-white/20 rounded-full flex items-center justify-center">
                 <div className="size-60 bg-white/40 rounded-full blur-3xl" />
            </div>
        </div>
      </Reveal>
    </section>
  );
}