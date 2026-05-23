
"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Check, Info, ShieldCheck, Zap } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { StaggerContainer, StaggerItem, Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

const Tiers = [
  {
    name: "Academy",
    imageId: "genesis-tier-3",
    category: "Genesis NFT",
    description: "Foundational access for new managers",
    supply: "10,000",
    minted: 6420,
    rarity: "Common",
    features: [
      "Priority Beta access",
      "Starter Academy Pack",
      "Standard Stadium Perks"
    ],
    color: "text-[#82C43C]",
    borderColor: "border-[#82C43C]/20",
    glowColor: "group-hover:shadow-[#82C43C]/10",
    btnText: "Explore Academy",
    isTopTier: false
  },
  {
    name: "Professional",
    imageId: "professional-box",
    category: "Genesis NFT",
    description: "Enhanced competitive advantages",
    supply: "5,000",
    minted: 3105,
    rarity: "Rare",
    features: [
      "Competitive match perks",
      "Professional Player card",
      "Enhanced IFM utility"
    ],
    color: "text-[#00C2FF]",
    borderColor: "border-[#00C2FF]/20",
    glowColor: "group-hover:shadow-[#00C2FF]/10",
    btnText: "Explore Professional",
    isTopTier: false
  },
  {
    name: "Elite",
    imageId: "genesis-tier-2",
    category: "Genesis NFT",
    description: "Premium ecosystem positioning",
    supply: "2,500",
    minted: 1890,
    rarity: "Epic",
    features: [
      "Premium facility access",
      "Advanced AI tools",
      "Priority marketplace fees"
    ],
    color: "text-[#9B51E0]",
    borderColor: "border-[#9B51E0]/20",
    glowColor: "group-hover:shadow-[#9B51E0]/10",
    btnText: "Explore Elite",
    isTopTier: false
  },
  {
    name: "Invincible",
    imageId: "genesis-tier-1",
    category: "Genesis NFT",
    description: "Founder-grade legacy status",
    supply: "1,000",
    minted: 842,
    rarity: "Legendary",
    features: [
      "Lifetime status & perks",
      "Legendary Founder assets",
      "Governance weight"
    ],
    color: "text-primary",
    borderColor: "border-primary/30",
    glowColor: "group-hover:shadow-primary/20",
    btnText: "Explore Invincible",
    isTopTier: true
  }
];

export function GenesisGallery() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        {/* Header Section */}
        <Reveal className="max-w-3xl mb-16 space-y-6">
          <div className="flex items-center gap-2">
             <div className="h-px w-4 bg-primary/40" />
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">Digital Ownership</span>
             <div className="h-px w-4 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight text-white">
            Genesis NFT Tiers: Your <span className="text-primary">Ownership Layer.</span>
          </h2>
          <p className="text-white/40 text-sm font-medium leading-relaxed max-w-xl">
            Genesis NFTs are limited-supply founding assets. Each tier provides unique ecosystem positioning, starting squads, and permanent utility.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button className="rounded-full bg-primary text-black font-bold uppercase tracking-widest text-[10px] px-8 py-6 h-auto shadow-[0_0_30px_rgba(232,139,23,0.3)] transition-all hover:scale-105">
              Connect Wallet
            </Button>
            <Button variant="outline" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 px-8 py-6 h-auto text-[10px] font-bold uppercase tracking-widest transition-all">
              Whitepaper
            </Button>
          </div>
        </Reveal>

        {/* Tier Cards Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Tiers.map((tier, idx) => {
            const tierImage = PlaceHolderImages.find(img => img.id === tier.imageId);
            const progress = (tier.minted / parseInt(tier.supply.replace(',', ''))) * 100;

            return (
              <StaggerItem 
                key={idx} 
                className={cn(
                  "flex flex-col rounded-[2.5rem] border transition-all duration-500 group overflow-hidden h-full",
                  tier.borderColor,
                  tier.glowColor,
                  tier.isTopTier 
                  ? 'bg-[#121212]/90 backdrop-blur-md shadow-2xl' 
                  : 'bg-[#0A0A0A]/80 backdrop-blur-sm hover:bg-white/[0.02]'
                )}
              >
                {/* Asset Image Section */}
                <div className="relative aspect-[4/5] overflow-hidden group/img">
                  {tierImage?.imageUrl && (
                    <Image 
                      src={tierImage.imageUrl} 
                      alt={tier.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover/img:scale-110"
                      data-ai-hint={tierImage.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                  
                  {/* Scarcity Badge */}
                  <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <Badge className={cn(
                      "text-[8px] font-black tracking-[0.2em] px-3 py-1 border-none",
                      tier.isTopTier ? "bg-primary text-black" : "bg-black/60 text-white backdrop-blur-md"
                    )}>{tier.rarity}</Badge>
                  </div>

                  {/* Mint Progress Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 space-y-2">
                    <div className="flex justify-between items-end text-[8px] font-black uppercase tracking-widest text-white/40">
                      <span>Mint Progress</span>
                      <span className="text-white">{tier.minted} / {tier.supply}</span>
                    </div>
                    <Progress value={progress} className="h-1 bg-white/5" />
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 space-y-6 flex-1 flex flex-col">
                  <div className="space-y-1">
                    <h3 className={cn("text-2xl font-headline font-bold", tier.color)}>{tier.name}</h3>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">{tier.description}</p>
                  </div>

                  <ul className="space-y-3 flex-1">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3">
                        <Check className={cn("size-3.5 shrink-0 mt-0.5", tier.color)} />
                        <span className="text-[11px] font-medium text-white/60 group-hover:text-white transition-colors">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Authenticity Block */}
                  <div className="pt-6 border-t border-white/5 space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className={cn("size-3.5", tier.color)} />
                        <span className="text-[8px] font-bold text-white/30 uppercase tracking-[0.2em]">Asset Authenticity</span>
                      </div>
                      <span className="text-[8px] font-black text-white/60 uppercase">Verified</span>
                    </div>

                    <Button 
                      className={cn(
                        "w-full rounded-2xl h-12 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500",
                        tier.isTopTier 
                        ? 'bg-primary text-black hover:bg-primary/90 shadow-lg shadow-primary/20' 
                        : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                      )}
                    >
                      <Zap className="size-3 mr-2 fill-current" />
                      {tier.btnText}
                    </Button>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
