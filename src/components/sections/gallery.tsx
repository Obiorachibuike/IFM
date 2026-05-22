"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { StaggerContainer, StaggerItem, Reveal } from "@/components/ui/reveal";

const Tiers = [
  {
    name: "Academy",
    category: "Genesis",
    description: "Entry-level access",
    features: [
      "Entry-tier access",
      "Development-focused start",
      "Early ecosystem participation"
    ],
    color: "text-[#82C43C]",
    btnText: "Explore Academy",
    isTopTier: false
  },
  {
    name: "Professional",
    category: "Genesis",
    description: "Competitive edge",
    features: [
      "Competitive progression",
      "Stronger starting position",
      "Enhanced ecosystem utility"
    ],
    color: "text-[#00C2FF]",
    btnText: "Explore Professional",
    isTopTier: false
  },
  {
    name: "Elite",
    category: "Genesis",
    description: "Premium layer",
    features: [
      "High-performance access",
      "Advanced competitive edge",
      "Premium progression layer"
    ],
    color: "text-[#9B51E0]",
    btnText: "Explore Elite",
    isTopTier: false
  },
  {
    name: "Invincible",
    category: "Genesis",
    description: "Founder-grade status",
    features: [
      "Top-tier access",
      "Founder-grade status",
      "Legacy and economic advantage"
    ],
    color: "text-primary",
    btnText: "Explore Invincible",
    isTopTier: true
  }
];

export function GenesisGallery() {
  const boxImg = PlaceHolderImages.find(img => img.id === 'professional-box');

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        {/* Header Section */}
        <Reveal className="max-w-3xl mb-16 space-y-6">
          <div className="flex items-center gap-2">
             <div className="h-px w-4 bg-primary/40" />
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">Genesis Access</span>
             <div className="h-px w-4 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight text-white">
            A structured entry layer into the <span className="text-primary">IFM ecosystem.</span>
          </h2>
          <p className="text-muted-foreground text-sm font-medium leading-relaxed max-w-xl">
            Four tiers. One goal: position yourself in the ecosystem based on your ambition, capital, and competitive intent.
          </p>
          <Button variant="outline" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 px-6 py-5 text-xs font-bold uppercase tracking-widest transition-all">
            View Genesis Details
          </Button>
        </Reveal>

        {/* Featured Image - The Professional Box */}
        <Reveal direction="up" delay={0.4}>
          <div className="relative w-full aspect-[21/9] rounded-3xl overflow-hidden border border-white/5 mb-24 group">
            {boxImg?.imageUrl && (
              <Image 
                src={boxImg.imageUrl} 
                alt="IFM Professional Box"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
                data-ai-hint="futuristic crate"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            
            {/* Box Labels matching screenshot */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-center space-y-2">
                 <span className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white/90 drop-shadow-2xl">IFM</span>
                 <div className="text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase text-white/60">Invincible</div>
                 <div className="text-[10px] md:text-xs font-bold tracking-[0.1em] uppercase text-primary">Football Manager</div>
              </div>
            </div>
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 border border-primary/40 bg-black/40 backdrop-blur-md px-6 py-2 rounded-sm text-[10px] font-bold uppercase tracking-[0.3em] text-white">
              Professional Box
            </div>
          </div>
        </Reveal>

        {/* Tier Cards Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Tiers.map((tier, idx) => (
            <StaggerItem 
              key={idx} 
              className={`flex flex-col p-8 rounded-3xl border transition-all duration-300 ${
                tier.isTopTier 
                ? 'bg-[#121212]/80 backdrop-blur-md border-primary/30 shadow-[0_0_40px_rgba(232,139,23,0.05)]' 
                : 'bg-[#0A0A0A]/60 backdrop-blur-sm border-white/5 hover:border-white/10'
              }`}
            >
              <div className="space-y-6 flex-1">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Genesis</span>
                    {tier.isTopTier && (
                      <Badge className="bg-primary/10 text-primary border-primary/20 text-[8px] font-black tracking-[0.2em] px-2">★ TOP TIER</Badge>
                    )}
                  </div>
                  <h3 className={`text-2xl font-headline font-bold ${tier.color}`}>{tier.name}</h3>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">{tier.description}</p>
                </div>

                <ul className="space-y-4 pt-4">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <Check className={`size-4 shrink-0 mt-0.5 ${tier.color}`} />
                      <span className="text-xs font-medium text-white/70">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12">
                <Button 
                  className={`w-full rounded-xl h-12 text-[10px] font-bold uppercase tracking-widest transition-all ${
                    tier.isTopTier 
                    ? 'bg-gradient-to-r from-primary to-[#B82B14] text-black hover:opacity-90 shadow-lg shadow-primary/20' 
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                  }`}
                >
                  {tier.btnText}
                </Button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}