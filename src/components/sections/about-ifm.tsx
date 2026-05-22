"use client";

import { Trophy, Globe, Gem, Target, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { StaggerContainer, StaggerItem, Reveal } from "@/components/ui/reveal";

const mainFeatures = [
  {
    icon: <Target className="size-5 text-white" />,
    title: "Football Manager Game",
    description: "Build your squad, shape tactics, develop talent, and compete across a long-term football management ecosystem."
  },
  {
    icon: <Trophy className="size-5 text-white" />,
    title: "Digital Ownership",
    description: "Players, assets, and progression systems are designed to create real value and persistent engagement across the platform."
  },
  {
    icon: <Globe className="size-5 text-white" />,
    title: "Competitive Leagues",
    description: "Rise through divisions, chase rewards, strengthen your club, and compete for status in a global manager economy."
  },
  {
    icon: <Gem className="size-5 text-white" />,
    title: "IFM Economy",
    description: "The IFM token powers transfers, upgrades, marketplace activity, competitions, and the wider economic loop."
  }
];

const gameplayDetails = [
  {
    number: "01",
    title: "Squad Management",
    description: "Control lineups, roles, formations, and player development as you build a club with long-term ambition."
  },
  {
    number: "02",
    title: "Match Competition",
    description: "Compete in league-based progression systems where strategy, performance, and preparation shape your results."
  },
  {
    number: "03",
    title: "Training & Growth",
    description: "Improve player performance, sharpen tactical identity, and invest in systems that compound over time."
  },
  {
    number: "04",
    title: "Transfers & Market",
    description: "Strengthen your club through player movement, asset decisions, and a football-first marketplace loop."
  }
];

export function AboutIFM() {
  const gameplayImg = PlaceHolderImages.find(img => img.id === 'gameplay-preview');

  return (
    <div className="relative">
      {/* Ticker Section */}
      <div className="py-6 border-y border-white/5 overflow-hidden bg-black/20">
        <div className="flex animate-marquee whitespace-nowrap gap-12 items-center">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 flex items-center gap-4">
                System Economy <span className="size-1 rounded-full bg-primary/40" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 flex items-center gap-4">
                Football-First <span className="size-1 rounded-full bg-primary/40" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 flex items-center gap-4">
                Genesis Access <span className="size-1 rounded-full bg-primary/40" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 flex items-center gap-4">
                IFM Token <span className="size-1 rounded-full bg-primary/40" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 flex items-center gap-4">
                Competitive Leagues <span className="size-1 rounded-full bg-primary/40" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-24 container px-4 mx-auto text-center">
        <Reveal className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-center gap-2">
             <div className="h-px w-8 bg-primary/40" />
             <span className="text-[10px] font-bold uppercase tracking-widest text-primary">What is IFM</span>
             <div className="h-px w-8 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight text-white">
            A football manager brand with a <span className="text-gradient-primary">real ownership layer.</span>
          </h2>
          <p className="text-muted-foreground text-sm font-medium">
            Football-first gameplay. A competitive ecosystem. An economy that rewards ambition.
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 text-left">
          {mainFeatures.map((feature, idx) => (
            <StaggerItem key={idx} className="p-8 rounded-3xl bg-[#0A0A0A]/60 backdrop-blur-sm border border-white/5 hover:border-white/10 transition-colors space-y-4">
              <div className="size-10 rounded-xl bg-white/5 flex items-center justify-center">
                {feature.icon}
              </div>
              <h4 className="font-headline font-bold text-lg text-white">{feature.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                {feature.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Gameplay Showcase Section */}
      <section className="py-24 container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <Reveal className="space-y-8">
              <div className="flex items-center gap-2">
                 <div className="h-px w-8 bg-primary/40" />
                 <span className="text-[10px] font-bold uppercase tracking-widest text-primary">The Game</span>
                 <div className="h-px w-8 bg-primary/40" />
              </div>
              <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight text-white">
                Football-first gameplay at the <span className="text-gradient-blue">core of the platform.</span>
              </h2>
              <p className="text-white/60 text-sm leading-relaxed font-medium max-w-lg">
                Visitors should leave with no doubt that IFM is a football manager experience built around squad building, matches, progression, tactics, and long-term club growth.
              </p>
              <Button className="rounded-full bg-primary hover:bg-primary/90 text-black font-bold uppercase tracking-widest text-[10px] px-8 py-6 shadow-[0_0_20px_rgba(232,139,23,0.3)] transition-all">
                Learn More
              </Button>
            </Reveal>

            {/* Feature List Cards */}
            <StaggerContainer className="space-y-4">
              {gameplayDetails.map((item, idx) => (
                <StaggerItem key={idx} className="p-6 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 flex gap-6 items-start hover:bg-white/[0.07] transition-all group">
                  <div className="size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary/40 transition-colors">
                    <span className="text-[10px] font-bold text-primary/80">{item.number}</span>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-headline font-bold text-white">{item.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <div className="relative">
            <Reveal direction="left" className="sticky top-24">
              <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/10 group shadow-2xl">
                {gameplayImg?.imageUrl && (
                  <Image 
                    src={gameplayImg.imageUrl} 
                    alt="Gameplay" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    data-ai-hint="football game"
                  />
                )}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="size-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                     <Play className="size-6 text-white fill-white ml-1" />
                   </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}