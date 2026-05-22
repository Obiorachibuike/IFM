"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const ladderData = [
  { rank: "01", name: "InvincibleManager", place: "1st place", reward: "5,000,000 IFM" },
  { rank: "02", name: "TacticalEmpire", place: "2nd place", reward: "2,500,000 IFM" },
  { rank: "03", name: "ClubBuilderX", place: "3rd place", reward: "1,250,000 IFM" },
];

const progressionSteps = [
  {
    step: "STEP 01",
    title: "Build Your Club",
    description: "Assemble your squad and set your tactical identity.",
    color: "text-orange-500",
    iconBg: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    hoverBorder: "hover:border-orange-500/50",
    glow: "hover:shadow-[0_0_30px_rgba(232,139,23,0.1)]"
  },
  {
    step: "STEP 02",
    title: "Compete in Leagues",
    description: "Enter divisions and battle for supremacy.",
    color: "text-blue-500",
    iconBg: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    hoverBorder: "hover:border-blue-500/50",
    glow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]"
  },
  {
    step: "STEP 03",
    title: "Earn Rewards",
    description: "Performance-based rewards drive progression.",
    color: "text-emerald-500",
    iconBg: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    hoverBorder: "hover:border-emerald-500/50",
    glow: "hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]"
  },
  {
    step: "STEP 04",
    title: "Upgrade Your Squad",
    description: "Reinvest earnings into player and club growth.",
    color: "text-purple-500",
    iconBg: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    hoverBorder: "hover:border-purple-500/50",
    glow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]"
  },
  {
    step: "STEP 05",
    title: "Climb the Divisions",
    description: "Rise through the global manager ladder.",
    color: "text-yellow-500",
    iconBg: "bg-yellow-500/10",
    borderColor: "border-yellow-500/20",
    hoverBorder: "hover:border-yellow-500/50",
    glow: "hover:shadow-[0_0_30px_rgba(234,179,8,0.1)]"
  }
];

export function Competition() {
  const compImg = PlaceHolderImages.find(img => img.id === 'competition-bg');

  return (
    <section id="competition" className="py-24 relative">
      <div className="container px-4 mx-auto">
        {/* Header Section */}
        <div className="max-w-3xl mb-16 space-y-6">
          <div className="flex items-center gap-2">
             <div className="h-px w-4 bg-primary/40" />
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">Competition</span>
             <div className="h-px w-4 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight text-white">
            Leagues, progression, and <span className="text-gradient-primary">reward-driven retention.</span>
          </h2>
          <p className="text-white/40 text-sm font-medium leading-relaxed max-w-xl">
            Competition, divisions, rewards, and progression that loops users back into play.
          </p>
        </div>

        {/* Top Grid: Ladder & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Reveal direction="right">
            <GlassCard className="p-8 bg-[#0A0A0A]/60 backdrop-blur-md border-white/5 space-y-8 h-full flex flex-col justify-center">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/40">League Snapshot</span>
                  <h3 className="text-xl font-headline font-bold text-white">Global Manager Ladder</h3>
                </div>
                <Badge variant="outline" className="border-primary/20 bg-primary/5 text-[8px] font-bold tracking-widest text-primary uppercase px-3 py-1">
                  Seasonal Rewards
                </Badge>
              </div>

              <div className="space-y-3">
                {ladderData.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5 group hover:bg-white/[0.04] transition-all cursor-default">
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/40 transition-all">
                        <span className="text-[10px] font-bold text-primary/80">{item.rank}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-white group-hover:text-primary transition-colors">{item.name}</span>
                        <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider">{item.place}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-primary">{item.reward}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          <Reveal direction="left">
            <div className="relative aspect-square rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl group">
              {compImg?.imageUrl && (
                <Image 
                  src={compImg.imageUrl} 
                  alt="Competition" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-[4s]"
                  data-ai-hint="football match"
                />
              )}
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>

        {/* Progression Steps List */}
        <StaggerContainer className="max-w-2xl space-y-4">
          {progressionSteps.map((item, idx) => (
            <StaggerItem key={idx}>
              <div className={cn(
                "p-6 rounded-2xl bg-[#0A0A0A]/60 backdrop-blur-md border transition-all duration-500 group cursor-pointer",
                item.borderColor,
                item.hoverBorder,
                item.glow
              )}>
                <div className="flex gap-6 items-center">
                  <div className={cn(
                    "size-12 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-110 transition-all duration-500 shadow-lg",
                    item.iconBg,
                    item.borderColor,
                    item.color
                  )}>
                    <span className="text-[10px] font-black">{item.step.split(' ')[1]}</span>
                  </div>
                  <div className="space-y-1">
                    <span className={cn("text-[8px] font-black uppercase tracking-[0.3em]", item.color)}>{item.step}</span>
                    <h4 className="font-headline font-bold text-white text-lg tracking-tight">{item.title}</h4>
                    <p className="text-xs text-white/40 leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
