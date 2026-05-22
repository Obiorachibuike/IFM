"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowLeftRight, ArrowUp, Trophy, ShoppingCart, Coins, ChevronRight } from "lucide-react";
import Image from "next/image";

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
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        {/* Top Section: The Engine */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
          <div className="relative group">
            <div className="p-12 rounded-[2rem] bg-[#0A0A0A] border border-white/5 relative z-10 space-y-8 shadow-2xl">
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">IFM Token</span>
                <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight">
                  The <span className="text-gradient-primary">engine of the ecosystem.</span>
                </h2>
                <p className="text-white/40 text-sm leading-relaxed max-w-md font-medium">
                  Powers transfers, upgrades, competitions, marketplace activity, and the wider platform economic loop without drowning users in jargon.
                </p>
              </div>

              {/* Total Supply Card */}
              <div className="p-8 rounded-2xl bg-[#0F0F0F] border border-white/5 space-y-1">
                <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/40">Total Supply</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-headline font-bold text-gradient-primary">10B</span>
                </div>
                <p className="text-[10px] text-white/20 font-bold uppercase tracking-wider pt-1">IFM token supply</p>
              </div>
            </div>
            {/* Glow effect matching screenshot */}
            <div className="absolute -inset-1 bg-primary/5 blur-3xl -z-0 opacity-50" />
          </div>

          <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
            {tokenImg?.imageUrl && (
              <Image 
                src={tokenImg.imageUrl} 
                alt="IFM Token" 
                fill 
                className="object-cover"
                data-ai-hint="blue coins"
              />
            )}
          </div>
        </div>

        {/* Bottom Section: Token Utility */}
        <div className="max-w-xl">
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-px w-8 bg-primary/40" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Token Utility</span>
                <div className="h-px w-8 bg-primary/40" />
              </div>
              <h2 className="text-4xl font-headline font-bold leading-tight">
                Every action inside IFM is<br /><span className="text-gradient">powered by the token.</span>
              </h2>
            </div>

            <div className="space-y-3">
              {tokenUtilities.map((utility, idx) => (
                <div 
                  key={idx} 
                  className="group flex items-center justify-between p-4 rounded-xl bg-[#0F0F0F] border border-white/5 hover:border-white/10 hover:bg-white/[0.02] transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className={`size-10 rounded-lg ${utility.iconBg} flex items-center justify-center shrink-0`}>
                      {utility.icon}
                    </div>
                    <span className="text-sm font-bold text-white/90">{utility.label}</span>
                  </div>
                  <ChevronRight className="size-3 text-white/20 group-hover:text-white/40 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
