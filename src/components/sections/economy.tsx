"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent, 
  type ChartConfig 
} from "@/components/ui/chart";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Coins, TrendingUp, Wallet, ArrowUpRight, BarChart3, PieChart } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const chartData = [
  { month: "Jan", rewards: 400, staking: 240 },
  { month: "Feb", rewards: 300, staking: 139 },
  { month: "Mar", rewards: 550, staking: 980 },
  { month: "Apr", rewards: 278, staking: 390 },
  { month: "May", rewards: 189, staking: 480 },
  { month: "Jun", rewards: 739, staking: 380 },
  { month: "Jul", rewards: 849, staking: 430 },
];

const chartConfig = {
  rewards: { label: "Gameplay Rewards", color: "hsl(var(--primary))" },
  staking: { label: "Club Staking", color: "hsl(var(--accent))" },
} satisfies ChartConfig;

export function EconomyDashboard() {
  return (
    <section className="py-24 bg-background relative">
      <div className="container px-4 mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-px w-4 bg-primary/40" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">IFM Ecosystem</span>
              <div className="h-px w-4 bg-primary/40" />
            </div>
            <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight">
              A structured economy built for <span className="text-primary">sustainable growth.</span>
            </h2>
            <p className="text-muted-foreground text-sm font-medium leading-relaxed max-w-xl">
              The IFM Tokenomics are designed to reward long-term participation, strategic management, and competitive performance within the platform.
            </p>
          </div>
          <div className="flex gap-4">
            <Badge variant="outline" className="border-white/5 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white/60">
              10B Max Supply
            </Badge>
            <Badge variant="outline" className="border-primary/20 bg-primary/5 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-primary">
              Deflationary Model
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Chart Container */}
          <div className="lg:col-span-8">
            <GlassCard className="h-full bg-[#0A0A0A] border-white/5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
                <div>
                  <h3 className="font-headline font-bold text-xl mb-1 flex items-center gap-2">
                    <BarChart3 className="size-5 text-primary" />
                    Economy Flow Visualization
                  </h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Monthly Distribution vs Staking Activity</p>
                </div>
                <div className="flex items-center gap-4">
                   <div className="flex items-center gap-2">
                      <div className="size-2 rounded-full bg-primary" />
                      <span className="text-[10px] font-bold text-white/40 uppercase">Rewards</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <div className="size-2 rounded-full bg-accent" />
                      <span className="text-[10px] font-bold text-white/40 uppercase">Staking</span>
                   </div>
                </div>
              </div>

              <div className="h-[350px] w-full mt-4">
                <ChartContainer config={chartConfig}>
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRewards" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorStaking" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="month" 
                      stroke="#333" 
                      fontSize={10} 
                      fontWeight="bold"
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(val) => val.toUpperCase()}
                    />
                    <YAxis hide />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area 
                      type="monotone" 
                      dataKey="rewards" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorRewards)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="staking" 
                      stroke="hsl(var(--accent))" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorStaking)" 
                    />
                  </AreaChart>
                </ChartContainer>
              </div>
            </GlassCard>
          </div>

          {/* Side Stats Container */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <GlassCard className="bg-[#111111] border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                <Coins className="size-24 text-primary" />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Circulating Supply</p>
                  <p className="text-3xl font-headline font-bold">5,500,000,000</p>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6">
                   <div className="space-y-1">
                      <p className="text-[8px] font-bold uppercase tracking-widest text-white/30">Total Rewards</p>
                      <p className="text-sm font-bold">4.5B IFM</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[8px] font-bold uppercase tracking-widest text-white/30">Genesis Lock</p>
                      <p className="text-sm font-bold">500M IFM</p>
                   </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="bg-[#111111] border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                <Wallet className="size-24 text-accent" />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Active Genesis Pool</p>
                  <p className="text-3xl font-headline font-bold">18.5% APY</p>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-green-500 bg-green-500/10 w-fit px-2 py-1 rounded uppercase">
                   <TrendingUp className="size-3" />
                   High Yield Tier
                </div>
              </div>
            </GlassCard>

            <div className="flex-1 flex flex-col p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-white/5 to-transparent hover:border-primary/20 transition-all cursor-pointer group">
              <div className="flex items-center justify-between mb-4">
                <PieChart className="size-6 text-white/40 group-hover:text-primary transition-colors" />
                <ArrowUpRight className="size-5 text-white/20 group-hover:text-white transition-colors" />
              </div>
              <h4 className="font-headline font-bold text-lg mb-2">Detailed Whitepaper</h4>
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                Review our comprehensive token allocation, locking schedules, and long-term emission strategy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
