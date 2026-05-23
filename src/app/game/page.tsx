"use client";

import { Nav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  LayoutDashboard, 
  Users, 
  Target, 
  TrendingUp, 
  Zap, 
  Shield, 
  Play, 
  ChevronRight,
  Database,
  Cpu
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const features = [
  {
    icon: <Database className="size-6" />,
    title: "Deep Simulation",
    description: "Every match is calculated using thousands of data points, ensuring that tactics beat luck every single time.",
    color: "text-orange-500",
    bg: "bg-orange-500/10"
  },
  {
    icon: <Cpu className="size-6" />,
    title: "AI-Driven Tactics",
    description: "Leverage the AI Architect to refine your team's identity and adapt to opponents in real-time.",
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    icon: <Shield className="size-6" />,
    title: "Persistent World",
    description: "Your club exists in a living, breathing ecosystem with a global transfer market and evolving leagues.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10"
  }
];

const squadStats = [
  { label: "Tactical Familiarity", value: 88, color: "bg-orange-500" },
  { label: "Squad Harmony", value: 92, color: "bg-blue-500" },
  { label: "Match Readiness", value: 75, color: "bg-emerald-500" },
];

export default function GamePage() {
  const gameplayImg = PlaceHolderImages.find(img => img.id === 'gameplay-preview');

  return (
    <main className="min-h-screen selection:bg-primary/30 overflow-x-hidden">
      <Nav />

      <div className="pt-20">
        {/* Game Hero */}
        <section className="relative py-32 overflow-hidden">
          <div className="container px-4 mx-auto relative z-10 text-center">
            <Reveal delay={0.2} duration={1.5}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-xl mb-8">
                <Play className="size-3.5 text-primary fill-primary" />
                <span className="text-[10px] font-black tracking-[0.2em] text-primary uppercase">
                  The Manager Suite v1.0
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.4} scale={0.95} duration={1.5}>
              <h1 className="text-6xl md:text-8xl font-headline font-bold leading-[1.05] tracking-tight text-white mb-8">
                Where <span className="text-gradient-primary">Tactics</span> <br />
                Meet <span className="text-white">Technology.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.6} direction="up" distance={20} duration={1.5}>
              <p className="text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed">
                Step into the high-stakes world of IFM. Manage your squad, outsmart opponents with deep tactical layers, and climb the global pyramid.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Tactical Pitch Visual */}
        <section className="py-24 container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Tactical Control Panel */}
            <div className="lg:col-span-4 space-y-8">
              <Reveal direction="right" duration={1.5}>
                <div className="space-y-6">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Management Suite</span>
                  <h2 className="text-4xl md:text-5xl font-headline font-bold text-white">Full Squad Control.</h2>
                  <p className="text-white/40 font-medium leading-relaxed">
                    Adjust lineups, individual player roles, and team mentalities. Every decision impacts the simulation engine's outcome.
                  </p>
                </div>
              </Reveal>

              <StaggerContainer className="space-y-4">
                {squadStats.map((stat, idx) => (
                  <StaggerItem key={idx}>
                    <GlassCard className="p-6 border-white/5 bg-white/[0.02]">
                      <div className="flex justify-between items-end mb-3">
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{stat.label}</span>
                        <span className="text-sm font-bold text-white">{stat.value}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${stat.color} transition-all duration-1000`} 
                          style={{ width: `${stat.value}%` }} 
                        />
                      </div>
                    </GlassCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <Reveal direction="up" delay={0.8}>
                <Button className="w-full h-16 rounded-2xl bg-primary text-black font-black uppercase tracking-[0.2em] text-[11px] shadow-[0_0_40px_rgba(232,139,23,0.3)] hover:scale-105 transition-all">
                  Initialize Tactics Engine
                </Button>
              </Reveal>
            </div>

            {/* Right: Pitch Visualization */}
            <div className="lg:col-span-8 relative">
              <Reveal direction="left" duration={1.5}>
                <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden border border-white/10 bg-[#0A0A0A]/80 backdrop-blur-xl shadow-2xl">
                  {/* Pitch Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 border-b border-white/20 top-1/2" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-40 border border-white/20 rounded-full" />
                  </div>

                  {/* Player Cards (Mockup) */}
                  <div className="absolute inset-0 p-12">
                    {/* Striker */}
                    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float">
                      <div className="size-20 rounded-2xl bg-gradient-to-br from-primary to-accent p-[2px] shadow-2xl">
                        <div className="size-full bg-black rounded-[14px] flex flex-col items-center justify-center p-2 text-center">
                          <span className="text-[10px] font-black text-primary">ST</span>
                          <span className="text-[8px] font-bold text-white/60">MANAGER</span>
                        </div>
                      </div>
                    </div>
                    {/* Midfielders */}
                    <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 animate-float" style={{ animationDelay: '1s' }}>
                      <div className="size-16 rounded-2xl bg-white/5 border border-white/10 p-[2px]">
                        <div className="size-full bg-black/40 rounded-[14px] flex flex-col items-center justify-center p-2 text-center">
                          <span className="text-[10px] font-black text-blue-500">CM</span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 animate-float" style={{ animationDelay: '1.5s' }}>
                      <div className="size-16 rounded-2xl bg-white/5 border border-white/10 p-[2px]">
                        <div className="size-full bg-black/40 rounded-[14px] flex flex-col items-center justify-center p-2 text-center">
                          <span className="text-[10px] font-black text-blue-500">CM</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Image Overlay */}
                  {gameplayImg?.imageUrl && (
                    <div className="absolute inset-0 pointer-events-none opacity-20">
                      <Image 
                        src={gameplayImg.imageUrl} 
                        alt="Game UI" 
                        fill 
                        className="object-cover"
                      />
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>
              </Reveal>

              {/* Decorative Elements */}
              <div className="absolute -top-12 -right-12 size-48 bg-primary/10 blur-[100px] rounded-full -z-10 animate-pulse" />
              <div className="absolute -bottom-12 -left-12 size-64 bg-blue-500/10 blur-[120px] rounded-full -z-10 animate-pulse" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-24 bg-white/[0.01]">
          <div className="container px-4 mx-auto">
            <Reveal className="text-center mb-16 space-y-4">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">The Core Tech</span>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-white">Engine Specifications</h2>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, idx) => (
                <StaggerItem key={idx}>
                  <div className="p-10 rounded-[2.5rem] bg-[#0A0A0A]/60 backdrop-blur-md border border-white/5 hover:border-white/10 transition-all duration-500 group h-full">
                    <div className={cn("size-14 rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform duration-500", feature.bg, feature.color)}>
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-headline font-bold text-white mb-4">{feature.title}</h3>
                    <p className="text-white/40 leading-relaxed font-medium">{feature.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Division Pyramid */}
        <section className="py-24 container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <Reveal direction="right" duration={1.5}>
              <div className="space-y-10">
                <div className="space-y-6">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">The Pyramid</span>
                  <h2 className="text-4xl md:text-6xl font-headline font-bold text-white leading-tight">
                    Climb the global <br />
                    <span className="text-gradient-primary">manager ladder.</span>
                  </h2>
                  <p className="text-white/40 text-lg font-medium leading-relaxed">
                    Promotion and relegation drive the IFM economy. Rise through 10 divisions to reach the Invincible League, where the world's best managers compete for massive seasonal rewards.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-primary/20 transition-all group">
                    <TrendingUp className="size-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="text-xl font-headline font-bold text-white mb-2">Division Scaling</h4>
                    <p className="text-sm text-white/40 leading-relaxed font-medium">Increased rewards and prestige as you ascend the pyramid.</p>
                  </div>
                  <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-blue-500/20 transition-all group">
                    <Zap className="size-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="text-xl font-headline font-bold text-white mb-2">Instant Promotion</h4>
                    <p className="text-sm text-white/40 leading-relaxed font-medium">Top performers can trigger mid-season surges into higher divisions.</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" duration={1.5}>
              <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 group shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/game-leagues/1000/1000" 
                  alt="Division Pyramid" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-[5s] opacity-50"
                  data-ai-hint="stadium crowd"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-6 p-12">
                     <div className="text-7xl font-headline font-bold text-white/10 tracking-tighter">LEAGUE I</div>
                     <div className="text-5xl font-headline font-bold text-white/30 tracking-tighter">LEAGUE II</div>
                     <div className="text-3xl font-headline font-bold text-primary tracking-tighter animate-pulse">YOUR DIVISION</div>
                     <div className="text-2xl font-headline font-bold text-white/50 tracking-tighter">LEAGUE IV</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
