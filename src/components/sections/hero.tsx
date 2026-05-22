"use client";

import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Play } from "lucide-react";
import Image from "next/image";
import { useWaitlist } from "@/components/waitlist-context";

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
        <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A]/80 border border-white/10 backdrop-blur-md">
            <div className="size-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span className="text-[10px] font-bold tracking-[0.1em] text-white/80 uppercase">
              Football Manager • Digital Ownership
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-headline font-bold leading-[1.1] tracking-tight text-white">
            <span className="text-gradient">Build Your Club.</span><br />
            <span className="text-gradient-primary">Compete Globally.</span><br />
            <span className="text-gradient">Own Your Legacy.</span>
          </h1>

          {/* Description */}
          <p className="text-lg text-white/60 max-w-lg leading-relaxed font-medium">
            Invincible Football Manager is the next-generation platform
            combining football-first gameplay, digital ownership, competitive
            progression, and a full ecosystem economy.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Button 
              onClick={openWaitlist}
              className="h-12 px-8 bg-primary text-black font-bold uppercase tracking-widest rounded-full hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(232,139,23,0.2)]"
            >
              Join Waitlist
            </Button>
            <Button variant="outline" className="h-12 px-8 bg-white/5 border-white/10 backdrop-blur-md text-white font-bold uppercase tracking-widest rounded-full hover:bg-white/10 transition-all group">
              <Play className="size-4 mr-2 fill-white group-hover:scale-110 transition-transform" />
              Explore Gameplay
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12">
            {[
              { label: "Genesis Tiers", value: "4" },
              { label: "IFM Supply", value: "10B" },
              { label: "Progression", value: "∞" },
              { label: "Football-First", value: "1st" },
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 backdrop-blur-md p-6 rounded-2xl flex flex-col items-center justify-center text-center space-y-1">
                <span className="text-2xl font-headline font-bold text-white text-gradient">{stat.value}</span>
                <span className="text-[10px] uppercase tracking-wider text-white/40 font-bold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Logo Watermark on right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10 hidden xl:block pointer-events-none">
        <div className="size-[600px] border-[40px] border-white/20 rounded-full flex items-center justify-center p-20">
            <div className="size-full border-[20px] border-white/20 rounded-full flex items-center justify-center">
                 <div className="size-40 bg-white/40 rounded-full" />
            </div>
        </div>
      </div>
    </section>
  );
}
