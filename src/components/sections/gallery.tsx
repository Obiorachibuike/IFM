
"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Check, Info } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { StaggerContainer, StaggerItem, Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const Tiers = [
  {
    name: "Academy",
    category: "Genesis NFT",
    description: "Entry-level access",
    supply: "10,000",
    rarity: "Common",
    features: [
      "Priority Beta access",
      "Starter Academy Pack",
      "Ecosystem participation rights"
    ],
    color: "text-[#82C43C]",
    btnText: "Explore Academy",
    isTopTier: false
  },
  {
    name: "Professional",
    category: "Genesis NFT",
    description: "Competitive edge",
    supply: "5,000",
    rarity: "Rare",
    features: [
      "Competitive match perks",
      "Professional Player card",
      "Enhanced IFM token utility"
    ],
    color: "text-[#00C2FF]",
    btnText: "Explore Professional",
    isTopTier: false
  },
  {
    name: "Elite",
    category: "Genesis NFT",
    description: "Premium layer",
    supply: "2,500",
    rarity: "Epic",
    features: [
      "Premium facility access",
      "Advanced AI training tools",
      "Priority marketplace listings"
    ],
    color: "text-[#9B51E0]",
    btnText: "Explore Elite",
    isTopTier: false
  },
  {
    name: "Invincible",
    category: "Genesis NFT",
    description: "Founder-grade status",
    supply: "1,000",
    rarity: "Legendary",
    features: [
      "Lifetime status & perks",
      "Legendary Founder assets",
      "Global governance weight"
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
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">Genesis Tiers</span>
             <div className="h-px w-4 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight text-white">
            Genesis NFT Tiers: Your <span className="text-primary">Ownership Layer.</span>
          </h2>
          <p className="text-muted-foreground text-sm font-medium leading-relaxed max-w-xl">
            Genesis NFTs are limited-supply founding assets. Each tier provides unique ecosystem positioning, starting squads, and permanent utility for the serious manager.
          </p>
          <div className="flex gap-4">
            <Button className="rounded-full bg-primary text-black font-bold uppercase tracking-widest text-[10px] px-8 py-6 h-auto shadow-[0_0_30px_rgba(232,139,23,0.3)]">
              Register for Mint
            </Button>
            <Button variant="outline" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 px-8 py-6 h-auto text-[10px] font-bold uppercase tracking-widest transition-all">
              Whitepaper
            </Button>
          </div>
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
            
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-center space-y-2">
                 <span className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-white/90 drop-shadow-2xl">IFM</span>
                 <div className="text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase text-white/60">Genesis Asset</div>
                 <div className="text-[10px] md:text-xs font-bold tracking-[0.1em] uppercase text-primary">NFT Certification</div>
              </div>
            </div>
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 border border-primary/40 bg-black/40 backdrop-blur-md px-6 py-2 rounded-sm text-[10px] font-bold uppercase tracking-[0.3em] text-white">
              Professional Tier • Verified NFT
            </div>
          </div>
        </Reveal>

        {/* Tier Cards Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Tiers.map((tier, idx) => (
            <StaggerItem 
              key={idx} 
              className={cn(
                "flex flex-col p-8 rounded-[2.5rem] border transition-all duration-500 group",
                tier.isTopTier 
                ? 'bg-[#121212]/80 backdrop-blur-md border-primary/30 shadow-[0_0_40px_rgba(232,139,23,0.05)]' 
                : 'bg-[#0A0A0A]/60 backdrop-blur-sm border-white/5 hover:border-white/20'
              )}
            >
              <div className="space-y-6 flex-1">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em]">{tier.category}</span>
                    <Badge className={cn(
                      "text-[8px] font-black tracking-[0.2em] px-2 py-0.5",
                      tier.isTopTier ? "bg-primary text-black" : "bg-white/5 text-white/40"
                    )}>{tier.rarity}</Badge>
                  </div>
                  <div>
                    <h3 className={cn("text-3xl font-headline font-bold mb-1", tier.color)}>{tier.name}</h3>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">{tier.description}</p>
                  </div>
                  
                  {/* NFT Supply Info */}
                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[8px] font-bold text-white/20 uppercase tracking-widest block">Total Supply</span>
                      <span className="text-xs font-black text-white">{tier.supply}</span>
                    </div>
                    <Info className="size-3 text-white/10" />
                  </div>
                </div>

                <ul className="space-y-4 pt-4 border-t border-white/5">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <Check className={cn("size-4 shrink-0 mt-0.5", tier.color)} />
                      <span className="text-xs font-medium text-white/60 group-hover:text-white transition-colors">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12">
                <Button 
                  className={cn(
                    "w-full rounded-2xl h-14 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500",
                    tier.isTopTier 
                    ? 'bg-gradient-to-r from-primary to-[#B82B14] text-black hover:opacity-90 shadow-lg shadow-primary/20 hover:scale-105' 
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:translate-y-[-2px]'
                  )}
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
