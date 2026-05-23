"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowLeftRight, ArrowUp, Trophy, ShoppingCart, Coins, ChevronRight, PieChart as ChartIcon, Terminal, Link2, Globe } from "lucide-react";
import Image from "next/image";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Pie, PieChart, Cell, ResponsiveContainer } from "recharts";

const tokenUtilities = [
  {
    icon: <ArrowLeftRight className="size-5" />,
    label: "On-Chain Transfers",
    description: "Global manager marketplace with absolute ledger transparency.",
    borderColor: "border-orange-500/20",
    iconColor: "text-orange-500",
    iconBg: "bg-orange-500/10",
  },
  {
    icon: <ArrowUp className="size-5" />,
    label: "System Upgrades",
    description: "Enhance facility infrastructure and squad neural development.",
    borderColor: "border-blue-500/20",
    iconColor: "text-blue-500",
    iconBg: "bg-blue-500/10",
  },
  {
    icon: <Trophy className="size-5" />,
    label: "Protocol Entry",
    description: "Access high-stakes tournament tiers for massive yield.",
    borderColor: "border-yellow-500/20",
    iconColor: "text-yellow-500",
    iconBg: "bg-yellow-500/10",
  }
];

const distributionData = [
  { name: "Ecosystem Yield", value: 40, color: "hsl(var(--primary))" },
  { name: "Public Allocation", value: 20, color: "hsl(var(--brand-blue))" },
  { name: "Liquidity Pool", value: 15, color: "hsl(var(--accent))" },
  { name: "Protocol Core", value: 15, color: "#9B51E0" },
  { name: "Staking Node", value: 10, color: "#10B981" },
];

const txFeed = [
  { type: 'MINT', asset: 'ELITE #241', price: '1,200 IFM', time: '2s ago' },
  { type: 'TRANSFER', asset: 'SQUAD PACK', price: '500 IFM', time: '14s ago' },
  { type: 'STAKE', asset: 'MANAGER NODE', price: '10,000 IFM', time: '1m ago' },
];

export function EconomyDashboard() {
  const tokenImg = PlaceHolderImages.find(img => img.id === 'token-visual');

  return (
    <section id="economy" className="py-32 relative">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <Reveal direction="right">
            <div className="space-y-12">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Terminal className="size-5 text-primary" />
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Protocol Economy</span>
                </div>
                <h2 className="text-6xl md:text-8xl font-headline font-bold leading-[0.9] tracking-tighter text-white">
                  THE <span className="text-gradient-primary">LEDGER</span> ENGINE.
                </h2>
                <p className="text-white/40 text-xl font-medium leading-relaxed max-w-lg border-l-2 border-primary/20 pl-8">
                  A fixed-supply utility protocol powering every neural simulation and asset movement in the IFM ecosystem.
                </p>
              </div>

              {/* Transaction HUD */}
              <div className="p-8 rounded-[2.5rem] bg-black/40 border border-white/5 backdrop-blur-3xl space-y-6">
                 <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">Live Protocol Feed</span>
                    <div className="flex items-center gap-1.5">
                       <div className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                       <span className="text-[9px] font-bold text-green-500/60 uppercase">Realtime</span>
                    </div>
                 </div>
                 <div className="space-y-3">
                    {txFeed.map((tx, i) => (
                      <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5 group hover:border-primary/20 transition-all">
                        <div className="flex items-center gap-4">
                           <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded uppercase">{tx.type}</span>
                           <span className="text-xs font-bold text-white/60">{tx.asset}</span>
                        </div>
                        <div className="flex flex-col items-end">
                           <span className="text-xs font-bold text-white">{tx.price}</span>
                           <span className="text-[9px] font-bold text-white/20">{tx.time}</span>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" className="relative">
             <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl group animate-float">
                {tokenImg?.imageUrl && (
                  <Image 
                    src={tokenImg.imageUrl} 
                    alt="IFM Token" 
                    fill 
                    className="object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
                    data-ai-hint="blue coins"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                   <div className="size-48 rounded-full border border-primary/20 animate-ping opacity-20" />
                </div>
             </div>
          </Reveal>
        </div>

        {/* Tokenomics HUD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32">
           <Reveal direction="up" className="lg:col-span-4 p-10 rounded-[2.5rem] bg-black/40 border border-white/5 backdrop-blur-3xl space-y-8">
              <div className="space-y-2">
                 <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Node Allocation</span>
                 <h3 className="text-3xl font-headline font-bold text-white">Supply Architecture</h3>
              </div>
              <div className="space-y-4">
                 {distributionData.map((item, i) => (
                   <div key={i} className="flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                        <div className="size-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
                        <span className="text-sm font-bold text-white/40 group-hover:text-white transition-colors">{item.name}</span>
                      </div>
                      <span className="text-sm font-black text-white">{item.value}%</span>
                   </div>
                 ))}
              </div>
           </Reveal>

           <Reveal direction="up" delay={0.2} className="lg:col-span-8 p-10 rounded-[2.5rem] bg-black/40 border border-white/5 backdrop-blur-3xl flex items-center justify-center min-h-[400px]">
              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={8}
                      dataKey="value"
                    >
                      {distributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
           </Reveal>
        </div>

        {/* Action Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {tokenUtilities.map((utility, i) => (
             <StaggerItem key={i}>
                <div className={cn(
                  "p-10 rounded-[2.5rem] bg-[#0A0A0A]/60 backdrop-blur-3xl border transition-all duration-700 group cursor-pointer",
                  utility.borderColor,
                  "hover:shadow-[0_0_40px_rgba(255,255,255,0.02)]"
                )}>
                   <div className="space-y-8 relative z-10">
                      <div className={cn(
                        "size-14 rounded-2xl flex items-center justify-center transition-transform duration-700 group-hover:scale-110",
                        utility.iconBg,
                        utility.iconColor
                      )}>
                        {utility.icon}
                      </div>
                      <div className="space-y-3">
                         <h4 className="text-2xl font-headline font-bold text-white tracking-tight">{utility.label}</h4>
                         <p className="text-sm text-white/40 leading-relaxed font-medium">{utility.description}</p>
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