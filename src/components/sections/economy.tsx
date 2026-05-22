"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowLeftRight, ArrowUp, Trophy, ShoppingCart, Coins, ChevronRight } from "lucide-react";
import Image from "next/image";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/reveal";

const tokenUtilities = [
  {
    icon: <ArrowLeftRight className="size-4 text-[#E88B17]" />,
    label: "Player Transfers",
    iconBg: "bg-[#2A1D0F]"
  },
  {
    icon: <ArrowUp className="size-4 text-[#A8D1E7]" />,
    label: "Club Upgrades",
    iconBg: "bg-[#1A252C]"
  },
  {
    icon: <Trophy className="size-4 text-[#FACC15]" />,
    label: "Tournament Entry",
    iconBg: "bg-[#2E2813]"
  },
  {
    icon: <ShoppingCart className="size-4 text-[#A8D1E7]" />,
    label: "Marketplace",
    iconBg: "bg-[#1A252C]"
  },
  {
    icon: <Coins className="size-4 text-[#E88B17]" />,
    label: "Ecosystem Rewards",
    iconBg: "bg-[#2A1D0F]"
  }
];

export function EconomyDashboard() {
  const tokenImg = PlaceHolderImages.find(img => img.id === 'token-visual');

  return (
    <section className="py-24 relative">
      <div className="container px-4 mx-auto">
        {/* Top Section: The Engine */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <Reveal direction="right">
            <div className="relative group">
              <div className="p-12 rounded-[2.5rem] bg-[#0A0A0A]/60 backdrop-blur-sm border border-white/5 relative z-10 space-y-10 shadow-2xl hover:border-primary/20 transition-all duration-700">
                <div className="space-y-6">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">IFM Token</span>
                  <h2 className="text-5xl md:text-6xl font-headline font-bold leading-tight text-white">
                    The <span className="text-gradient-primary">engine of the ecosystem.</span>
                  </h2>
                  <p className="text-white/40 text-lg leading-relaxed max-w-md font-medium">
                    Powers transfers, upgrades, competitions, marketplace activity, and the wider platform economic loop.
                  </p>
                </div>

                {/* Total Supply Card */}
                <div className="p-10 rounded-[2rem] bg-white/[0.02] border border-white/5 space-y-2 hover:bg-white/[0.05] transition-all group/stat cursor-default">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Total Supply</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-7xl font-headline font-bold text-gradient-primary group-hover:scale-110 transition-transform origin-left duration-500">10B</span>
                  </div>
                  <p className="text-[10px] text-white/10 font-bold uppercase tracking-widest pt-2">IFM fixed supply protocol</p>
                </div>
              </div>
              {/* Glow effect matching screenshot */}
              <div className="absolute -inset-4 bg-primary/5 blur-3xl -z-0 opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
            </div>
          </Reveal>

          <Reveal direction="left" rotate={-5} scale={0.9} className="relative">
            <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.5)] group animate-float">
              {tokenImg?.imageUrl && (
                <Image 
                  src={tokenImg.imageUrl} 
                  alt="IFM Token" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-[3s]"
                  data-ai-hint="blue coins"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>

        {/* Bottom Section: Token Utility */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <Reveal className="space-y-12">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-px w-10 bg-primary/40" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Token Utility</span>
                  <div className="h-px w-10 bg-primary/40" />
                </div>
                <h2 className="text-5xl font-headline font-bold leading-[1.1] text-white">
                  Every action inside IFM is<br /><span className="text-gradient">powered by the token.</span>
                </h2>
              </div>

              <StaggerContainer className="space-y-3">
                {tokenUtilities.map((utility, idx) => (
                  <StaggerItem key={idx}>
                    <div 
                      className="group flex items-center justify-between p-5 rounded-2xl bg-[#0F0F0F]/60 backdrop-blur-sm border border-white/5 hover:border-white/20 hover:bg-white/[0.04] transition-all cursor-pointer glow-primary"
                    >
                      <div className="flex items-center gap-6">
                        <div className={`size-12 rounded-xl ${utility.iconBg} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                          {utility.icon}
                        </div>
                        <span className="text-sm font-black uppercase tracking-widest text-white/80 group-hover:text-white transition-colors">{utility.label}</span>
                      </div>
                      <ChevronRight className="size-4 text-white/20 group-hover:text-primary transition-all group-hover:translate-x-1" />
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}