"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Check, ShieldCheck, Zap, Database, Fingerprint, Lock } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { StaggerContainer, StaggerItem, Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

const Tiers = [
  {
    name: "Academy",
    imageId: "genesis-tier-3",
    rarity: "Common",
    supply: "10,000",
    minted: 6420,
    features: ["Priority Beta Access", "Starter Asset Pack", "Standard Perks"],
    color: "text-[#82C43C]",
    borderColor: "border-[#82C43C]/20",
    id: "ACAD-991"
  },
  {
    name: "Professional",
    imageId: "professional-box",
    rarity: "Rare",
    supply: "5,000",
    minted: 3105,
    features: ["Competitive Perks", "Pro Asset Unlock", "Enhanced Utility"],
    color: "text-[#00C2FF]",
    borderColor: "border-[#00C2FF]/20",
    id: "PROF-502"
  },
  {
    name: "Elite",
    imageId: "genesis-tier-2",
    rarity: "Epic",
    supply: "2,500",
    minted: 1890,
    features: ["Premium Facilities", "Neural AI Suite", "Fee Rebates"],
    color: "text-[#9B51E0]",
    borderColor: "border-[#9B51E0]/20",
    id: "ELIT-210"
  },
  {
    name: "Invincible",
    imageId: "genesis-tier-1",
    rarity: "Legendary",
    supply: "1,000",
    minted: 842,
    features: ["Founder Status", "Legendary Assets", "DAO Governance"],
    color: "text-primary",
    borderColor: "border-primary/30",
    id: "INVN-001"
  }
];

export function GenesisGallery() {
  return (
    <section className="py-32 relative overflow-hidden bg-black/20">
      <div className="container px-4 mx-auto">
        <Reveal className="max-w-4xl mb-24 space-y-8">
          <div className="flex items-center gap-4">
             <div className="size-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Database className="size-6 text-primary" />
             </div>
             <div>
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Founding Assets</span>
                <h2 className="text-5xl md:text-7xl font-headline font-bold text-white tracking-tighter">
                  GENESIS <span className="text-gradient-primary">ARCHIVE.</span>
                </h2>
             </div>
          </div>
          <p className="text-white/40 text-xl font-medium leading-relaxed max-w-2xl border-l-2 border-primary/20 pl-8">
            Limited-supply digital assets providing permanent platform utility. Verified on-chain, governed by management ambition.
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Tiers.map((tier, idx) => {
            const tierImage = PlaceHolderImages.find(img => img.id === tier.imageId);
            const progress = (tier.minted / parseInt(tier.supply.replace(',', ''))) * 100;

            return (
              <StaggerItem 
                key={idx} 
                className={cn(
                  "flex flex-col rounded-[2.5rem] border transition-all duration-700 group overflow-hidden h-full bg-[#0A0A0A]/60 backdrop-blur-3xl",
                  tier.borderColor,
                  "hover:shadow-[0_0_60px_rgba(255,255,255,0.02)]"
                )}
              >
                {/* NFT Asset Area */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <div className="hud-scan opacity-0 group-hover:opacity-100 transition-opacity" />
                  {tierImage?.imageUrl && (
                    <Image 
                      src={tierImage.imageUrl} 
                      alt={tier.name}
                      fill
                      className="object-cover transition-all duration-1000 grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110"
                      data-ai-hint={tierImage.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                  
                  {/* Digital Signature */}
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                    <Badge className={cn(
                      "text-[9px] font-black tracking-[0.2em] px-4 py-1.5 border-none rounded-xl",
                      tier.name === "Invincible" ? "bg-primary text-black" : "bg-black/60 text-white backdrop-blur-xl"
                    )}>{tier.rarity}</Badge>
                    <div className="size-8 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center">
                       <Fingerprint className="size-4 text-white/40" />
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-8 right-8 space-y-3">
                    <div className="flex justify-between items-end text-[9px] font-black uppercase tracking-widest text-white/30">
                      <span>Mint Progress</span>
                      <span className="text-white">{tier.minted} / {tier.supply}</span>
                    </div>
                    <Progress value={progress} className="h-1.5 bg-white/5" />
                  </div>
                </div>

                {/* Data Section */}
                <div className="p-10 space-y-8 flex-1 flex flex-col relative">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className={cn("text-3xl font-headline font-bold", tier.color)}>{tier.name}</h3>
                      <span className="text-[9px] font-mono text-white/20 mt-2">{tier.id}</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="size-1 rounded-full bg-primary/40" />
                       <span className="text-[10px] uppercase font-black tracking-widest text-white/30">Verified Founder Asset</span>
                    </div>
                  </div>

                  <ul className="space-y-4 flex-1">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-4 group/item">
                        <div className={cn("size-5 rounded-lg border border-white/5 flex items-center justify-center bg-white/[0.02] group-hover/item:border-primary/40 transition-all")}>
                           <Check className={cn("size-3", tier.color)} />
                        </div>
                        <span className="text-xs font-bold text-white/40 group-hover:text-white transition-colors">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-8 border-t border-white/5 space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                      <div className="flex items-center gap-3">
                        <Lock className="size-3.5 text-white/20" />
                        <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">Ownership Layer</span>
                      </div>
                      <ShieldCheck className={cn("size-4 opacity-40", tier.color)} />
                    </div>

                    <Button 
                      className={cn(
                        "w-full rounded-2xl h-14 text-[11px] font-black uppercase tracking-[0.3em] transition-all duration-500",
                        tier.name === "Invincible" 
                        ? 'bg-primary text-black hover:bg-primary/90 shadow-[0_0_40px_rgba(232,139,23,0.3)]' 
                        : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                      )}
                    >
                      <Zap className="size-4 mr-3 fill-current" />
                      Protocol Mint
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