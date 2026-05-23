
"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowLeftRight, ArrowUp, Trophy, ShoppingCart, Coins, ChevronRight, PieChart as ChartIcon } from "lucide-react";
import Image from "next/image";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Pie, PieChart, Cell, ResponsiveContainer } from "recharts";

const tokenUtilities = [
  {
    icon: <ArrowLeftRight className="size-5" />,
    label: "Player Transfers",
    description: "Trade players on the global marketplace with absolute transparency.",
    borderColor: "border-orange-500/20",
    iconColor: "text-orange-500",
    iconBg: "bg-orange-500/10",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(232,139,23,0.1)]",
    hoverBorder: "hover:border-orange-500/50"
  },
  {
    icon: <ArrowUp className="size-5" />,
    label: "Club Upgrades",
    description: "Enhance facilities and stadiums to boost performance.",
    borderColor: "border-blue-500/20",
    iconColor: "text-blue-500",
    iconBg: "bg-blue-500/10",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(59,130,246,0.1)]",
    hoverBorder: "hover:border-blue-500/50"
  },
  {
    icon: <Trophy className="size-5" />,
    label: "Tournament Entry",
    description: "Compete in high-stakes tournaments for massive rewards.",
    borderColor: "border-yellow-500/20",
    iconColor: "text-yellow-500",
    iconBg: "bg-yellow-500/10",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(234,179,8,0.1)]",
    hoverBorder: "hover:border-yellow-500/50"
  },
  {
    icon: <ShoppingCart className="size-5" />,
    label: "Marketplace",
    description: "Purchase exclusive digital assets and manager perks.",
    borderColor: "border-emerald-500/20",
    iconColor: "text-emerald-500",
    iconBg: "bg-emerald-500/10",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(16,185,129,0.1)]",
    hoverBorder: "hover:border-emerald-500/50"
  },
  {
    icon: <Coins className="size-5" />,
    label: "Ecosystem Rewards",
    description: "Earn tokens through performance and loyalty.",
    borderColor: "border-purple-500/20",
    iconColor: "text-purple-500",
    iconBg: "bg-purple-500/10",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.1)]",
    hoverBorder: "hover:border-purple-500/50"
  }
];

const distributionData = [
  { name: "Ecosystem Rewards", value: 40, color: "hsl(var(--primary))" },
  { name: "Public Sale", value: 20, color: "hsl(var(--brand-blue))" },
  { name: "Liquidity", value: 15, color: "hsl(var(--accent))" },
  { name: "Team & Advisors", value: 15, color: "#9B51E0" },
  { name: "Staking", value: 10, color: "#10B981" },
];

const chartConfig = {
  value: {
    label: "Allocation",
  },
} satisfies import("@/components/ui/chart").ChartConfig;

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

        {/* Tokenomics Distribution Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32 bg-white/[0.02] border border-white/5 rounded-[3rem] p-12 backdrop-blur-md">
           <Reveal direction="right" className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <ChartIcon className="size-6 text-primary" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Tokenomics</span>
                  <h3 className="text-3xl font-headline font-bold text-white">Supply Distribution</h3>
                </div>
              </div>
              <p className="text-white/40 font-medium leading-relaxed">
                A sustainable economic model designed for multi-year stability and player rewards. 40% of all supply is locked for ecosystem incentives.
              </p>
              <div className="space-y-4">
                {distributionData.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="size-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm font-bold text-white/60 group-hover:text-white transition-colors">{item.name}</span>
                    </div>
                    <span className="text-sm font-black text-white">{item.value}%</span>
                  </div>
                ))}
              </div>
           </Reveal>

           <Reveal direction="left" className="h-[300px] w-full">
              <ChartContainer config={chartConfig} className="h-full w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {distributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(255,255,255,0.05)" />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
           </Reveal>
        </div>

        {/* Bottom Section: Token Utility Cards */}
        <div className="space-y-12">
          <Reveal className="space-y-6 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <div className="h-px w-10 bg-primary/40" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Token Utility</span>
              <div className="h-px w-10 bg-primary/40" />
            </div>
            <h2 className="text-5xl font-headline font-bold leading-[1.1] text-white">
              Every action inside IFM is<br /><span className="text-gradient">powered by the token.</span>
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tokenUtilities.map((utility, idx) => (
              <StaggerItem key={idx}>
                <div 
                  className={cn(
                    "group relative p-8 rounded-[2rem] bg-[#0F0F0F]/60 backdrop-blur-sm border transition-all duration-500 cursor-pointer h-full",
                    utility.borderColor,
                    utility.hoverBorder,
                    utility.hoverGlow
                  )}
                >
                  <div className="space-y-6 relative z-10">
                    <div className={cn(
                      "size-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-500 border border-white/5",
                      utility.iconBg,
                      utility.iconColor
                    )}>
                      {utility.icon}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-headline font-bold text-white tracking-tight">{utility.label}</h4>
                        <ChevronRight className={cn(
                          "size-4 transition-all duration-500 group-hover:translate-x-1 opacity-20 group-hover:opacity-100",
                          utility.iconColor
                        )} />
                      </div>
                      <p className="text-sm text-white/40 leading-relaxed font-medium">
                        {utility.description}
                      </p>
                    </div>
                  </div>

                  {/* Subtle inner gradient on hover */}
                  <div className={cn(
                    "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem] pointer-events-none",
                    "bg-gradient-to-br from-white/[0.02] via-transparent to-transparent"
                  )} />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
