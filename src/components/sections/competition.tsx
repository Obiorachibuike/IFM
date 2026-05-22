"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";

const ladderData = [
  { rank: "01", name: "InvincibleManager", place: "1st place", reward: "5,000,000 IFM" },
  { rank: "02", name: "TacticalEmpire", place: "2nd place", reward: "2,500,000 IFM" },
  { rank: "03", name: "ClubBuilderX", place: "3rd place", reward: "1,250,000 IFM" },
];

const progressionSteps = [
  {
    step: "STEP 01",
    title: "Build Your Club",
    description: "Assemble your squad and set your tactical identity."
  },
  {
    step: "STEP 02",
    title: "Compete in Leagues",
    description: "Enter divisions and battle for supremacy."
  },
  {
    step: "STEP 03",
    title: "Earn Rewards",
    description: "Performance-based rewards drive progression."
  },
  {
    step: "STEP 04",
    title: "Upgrade Your Squad",
    description: "Reinvest earnings into player and club growth."
  },
  {
    step: "STEP 05",
    title: "Climb the Divisions",
    description: "Rise through the global manager ladder."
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
            Leagues, progression, and <span className="text-primary">reward-driven retention.</span>
          </h2>
          <p className="text-muted-foreground text-sm font-medium leading-relaxed max-w-xl">
            Competition, divisions, rewards, and progression that loops users back into play.
          </p>
        </div>

        {/* Top Grid: Ladder & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <GlassCard className="p-8 bg-[#0A0A0A]/60 backdrop-blur-sm border-white/5 space-y-8 h-full flex flex-col justify-center">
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
                <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-primary/80">{item.rank}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">{item.name}</span>
                      <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider">{item.place}</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-primary">{item.reward}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            {compImg?.imageUrl && (
              <Image 
                src={compImg.imageUrl} 
                alt="Competition" 
                fill 
                className="object-cover"
                data-ai-hint="football match"
              />
            )}
            {/* Overlay Gradient as seen in screenshot */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>
        </div>

        {/* Progression Steps List */}
        <div className="max-w-2xl space-y-3">
          {progressionSteps.map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-[#0A0A0A]/60 backdrop-blur-sm border border-white/5 hover:border-white/10 transition-all group">
              <div className="space-y-1">
                <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-primary/60">{item.step}</span>
                <h4 className="font-headline font-bold text-white text-lg">{item.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}