
"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent, 
  type ChartConfig 
} from "@/components/ui/chart";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Coins, TrendingUp, Wallet, ArrowUpRight } from "lucide-react";

const chartData = [
  { month: "Jan", rewards: 400, staking: 240 },
  { month: "Feb", rewards: 300, staking: 139 },
  { month: "Mar", rewards: 200, staking: 980 },
  { month: "Apr", rewards: 278, staking: 390 },
  { month: "May", rewards: 189, staking: 480 },
  { month: "Jun", rewards: 239, staking: 380 },
  { month: "Jul", rewards: 349, staking: 430 },
];

const chartConfig = {
  rewards: { label: "Gameplay Rewards", color: "hsl(var(--primary))" },
  staking: { label: "Club Staking", color: "hsl(var(--accent))" },
} satisfies ChartConfig;

export function EconomyDashboard() {
  return (
    <section className="py-24 bg-card/20 border-y border-border">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">ECONOMY <span className="text-primary">DASHBOARD</span></h2>
          <p className="text-muted-foreground">The beating heart of Invincible FM. A massive 10 Billion IFM supply, meticulously tiered to reward strategic growth and legendary performance.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <GlassCard className="h-full">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="font-headline font-bold text-xl mb-1">Ecosystem Flow</h3>
                  <p className="text-sm text-muted-foreground">Live tracking of rewards vs management staking</p>
                </div>
                <div className="flex items-center gap-2 text-green-500 bg-green-500/10 px-2 py-1 rounded text-xs">
                  <TrendingUp className="size-3" />
                  +12.5% Growth
                </div>
              </div>
              <div className="h-[300px] w-full">
                <ChartContainer config={chartConfig}>
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorRewards" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorStaking" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis hide />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area type="monotone" dataKey="rewards" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRewards)" />
                    <Area type="monotone" dataKey="staking" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorStaking)" />
                  </AreaChart>
                </ChartContainer>
              </div>
            </GlassCard>
          </div>

          <div className="space-y-6">
            <GlassCard className="bg-gradient-to-br from-primary/10 to-transparent">
              <div className="flex items-center gap-4 mb-4">
                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Coins className="text-primary size-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Total Supply</p>
                  <p className="text-2xl font-headline font-bold">10,000,000,000</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs border-t border-white/5 pt-4">
                <span className="text-muted-foreground">Locked: 4.5B</span>
                <span className="text-primary font-bold">Circulating: 5.5B</span>
              </div>
            </GlassCard>

            <GlassCard className="bg-gradient-to-br from-accent/10 to-transparent">
              <div className="flex items-center gap-4 mb-4">
                <div className="size-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <Wallet className="text-accent size-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Genesis Pool</p>
                  <p className="text-2xl font-headline font-bold">500,000,000</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs border-t border-white/5 pt-4">
                <span className="text-muted-foreground">APY: 18.5%</span>
                <span className="text-accent font-bold">Active Stakers: 2,400</span>
              </div>
            </GlassCard>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors group cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-lg mb-1">View Whitepaper</h4>
                  <p className="text-sm text-muted-foreground">Deep dive into IFM Tokenomics</p>
                </div>
                <ArrowUpRight className="size-6 text-muted group-hover:text-primary transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
