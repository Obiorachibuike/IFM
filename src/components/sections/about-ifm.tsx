"use client";

import { Target, Shield, Zap, TrendingUp, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const mainFeatures = [
  {
    icon: <Target className="size-6" />,
    title: "Football Manager Game",
    description: "Build your squad, shape tactics, develop talent, and compete across a long-term football management ecosystem.",
    color: "text-orange-500",
    iconBg: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    hoverBorder: "hover:border-orange-500/50",
    glow: "hover:shadow-[0_0_40px_rgba(232,139,23,0.1)]"
  },
  {
    icon: <Shield className="size-6" />,
    title: "Digital Ownership",
    description: "Players, assets, and progression systems are designed to create real value and persistent engagement across the platform.",
    color: "text-blue-500",
    iconBg: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    hoverBorder: "hover:border-blue-500/50",
    glow: "hover:shadow-[0_0_40px_rgba(59,130,246,0.1)]"
  },
  {
    icon: <TrendingUp className="size-6" />,
    title: "Competitive Leagues",
    description: "Rise through divisions, chase rewards, strengthen your club, and compete for status in a global manager economy.",
    color: "text-emerald-500",
    iconBg: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    hoverBorder: "hover:border-emerald-500/50",
    glow: "hover:shadow-[0_0_40px_rgba(16,185,129,0.1)]"
  },
  {
    icon: <Zap className="size-6" />,
    title: "IFM Economy",
    description: "The IFM token powers transfers, upgrades, marketplace activity, competitions, and the wider economic loop.",
    color: "text-purple-500",
    iconBg: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    hoverBorder: "hover:border-purple-500/50",
    glow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.1)]"
  }
];

const gameplayDetails = [
  {
    number: "01",
    title: "Squad Management",
    description: "Control lineups, roles, formations, and player development as you build a club with long-term ambition.",
    color: "text-orange-500",
    iconBg: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    hoverBorder: "hover:border-orange-500/50",
    glow: "hover:shadow-[0_0_30px_rgba(232,139,23,0.05)]"
  },
  {
    number: "02",
    title: "Match Competition",
    description: "Compete in league-based progression systems where strategy, performance, and preparation shape your results.",
    color: "text-blue-500",
    iconBg: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    hoverBorder: "hover:border-blue-500/50",
    glow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.05)]"
  },
  {
    number: "03",
    title: "Training & Growth",
    description: "Improve player performance, sharpen tactical identity, and invest in systems that compound over time.",
    color: "text-emerald-500",
    iconBg: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    hoverBorder: "hover:border-emerald-500/50",
    glow: "hover:shadow-[0_0_30px_rgba(16,185,129,0.05)]"
  },
  {
    number: "04",
    title: "Transfers & Market",
    description: "Strengthen your club through player movement, asset decisions, and a football-first marketplace loop.",
    color: "text-purple-500",
    iconBg: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    hoverBorder: "hover:border-purple-500/50",
    glow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.05)]"
  }
];

export function AboutIFM() {
  const gameplayImg = PlaceHolderImages.find(img => img.id === 'gameplay-preview');
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <div className="relative">
      {/* Ticker Section */}
      <div className="py-6 border-y border-white/5 overflow-hidden bg-black/20 backdrop-blur-sm">
        <div className="flex animate-marquee whitespace-nowrap gap-12 items-center">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 flex items-center gap-4">
                System Economy <span className="size-1 rounded-full bg-primary/40" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 flex items-center gap-4">
                Football-First <span className="size-1 rounded-full bg-primary/40" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 flex items-center gap-4">
                Genesis Access <span className="size-1 rounded-full bg-primary/40" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 flex items-center gap-4">
                IFM Token <span className="size-1 rounded-full bg-primary/40" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 flex items-center gap-4">
                Competitive Leagues <span className="size-1 rounded-full bg-primary/40" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-32 container px-4 mx-auto text-center overflow-hidden">
        <div ref={headerRef} className="max-w-3xl mx-auto space-y-8">
          <div className="flex items-center justify-center gap-3">
             <motion.div 
                initial={{ scaleX: 0, originX: 1, opacity: 0 }}
                animate={isHeaderInView ? { scaleX: 1, opacity: 1 } : {}}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-px w-10 bg-primary/40" 
             />
             <motion.span 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isHeaderInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="text-[10px] font-black uppercase tracking-[0.4em] text-primary"
             >
                Core Foundation
             </motion.span>
             <motion.div 
                initial={{ scaleX: 0, originX: 0, opacity: 0 }}
                animate={isHeaderInView ? { scaleX: 1, opacity: 1 } : {}}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-px w-10 bg-primary/40" 
             />
          </div>
          <Reveal delay={0.3} scale={0.95} duration={1.2}>
            <h2 className="text-5xl md:text-7xl font-headline font-bold leading-[1.1] text-white">
              A football manager brand with a <br />
              <span className="text-gradient-primary">real ownership layer.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.5} direction="up" distance={20} duration={1.2}>
            <p className="text-white/40 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
              Football-first gameplay. A competitive ecosystem. <br />
              An economy that rewards management ambition.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 text-left">
          {mainFeatures.map((feature, idx) => (
            <Reveal key={idx} direction="right" delay={0.2 * idx} distance={50} duration={1.2}>
              <div className={cn(
                "group relative p-10 rounded-[2.5rem] bg-[#0A0A0A]/60 backdrop-blur-md border transition-all duration-500 cursor-pointer h-full",
                feature.borderColor,
                feature.hoverBorder,
                feature.glow
              )}>
                <div className="space-y-8 relative z-10">
                  <div className={cn(
                    "size-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-500 border border-white/5",
                    feature.iconBg,
                    feature.color
                  )}>
                    {feature.icon}
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-headline font-bold text-2xl text-white tracking-tight">{feature.title}</h4>
                    <p className="text-sm text-white/40 leading-relaxed font-medium">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2.5rem] bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gameplay Showcase Section */}
      <section className="py-32 container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                 <motion.div 
                    initial={{ scaleX: 0, originX: 1, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-px w-10 bg-primary/40" 
                 />
                 <motion.span 
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 }}
                    className="text-[10px] font-black uppercase tracking-[0.4em] text-primary"
                 >
                    The Game
                 </motion.span>
                 <motion.div 
                    initial={{ scaleX: 0, originX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-px w-10 bg-primary/40" 
                 />
              </div>
              <Reveal direction="right" delay={0.2} duration={1.2}>
                <h2 className="text-5xl md:text-6xl font-headline font-bold leading-tight text-white">
                  Football-first gameplay at the <span className="text-gradient-blue">core of the platform.</span>
                </h2>
              </Reveal>
              <Reveal direction="right" delay={0.4} duration={1.2}>
                <p className="text-white/40 text-lg leading-relaxed font-medium max-w-lg">
                  IFM is a management experience built around squad building, progression, tactics, and long-term club growth.
                </p>
              </Reveal>
              <Reveal direction="up" delay={0.6} duration={1.2}>
                <Button className="rounded-full bg-primary hover:bg-primary/90 text-black font-black uppercase tracking-[0.2em] text-[11px] px-10 py-7 shadow-[0_0_40px_rgba(232,139,23,0.3)] transition-all hover:scale-105 active:scale-95">
                  Learn More <ChevronRight className="ml-2 size-4" />
                </Button>
              </Reveal>
            </div>

            {/* Feature List Cards */}
            <div className="space-y-4">
              {gameplayDetails.map((item, idx) => (
                <Reveal key={idx} direction="right" delay={0.2 * idx} distance={30} duration={1.2}>
                  <div className={cn(
                    "p-8 rounded-[2rem] bg-white/[0.02] backdrop-blur-sm border flex gap-8 items-start transition-all duration-500 group cursor-pointer",
                    item.borderColor,
                    item.hoverBorder,
                    item.glow,
                    "hover:bg-white/[0.04]"
                  )}>
                    <div className={cn(
                      "size-12 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-110 transition-all duration-500 shadow-lg",
                      item.iconBg,
                      item.borderColor,
                      item.color
                    )}>
                      <span className="text-sm font-black">{item.number}</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-headline font-bold text-xl text-white tracking-tight">{item.title}</h4>
                      <p className="text-sm text-white/40 leading-relaxed font-medium">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="relative">
            <Reveal direction="left" delay={0.3} className="sticky top-32" duration={1.5}>
              <div className="relative group">
                <div className="relative aspect-[16/10] rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.5)]">
                  {gameplayImg?.imageUrl && (
                    <Image 
                      src={gameplayImg.imageUrl} 
                      alt="Gameplay" 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-[4s]"
                      data-ai-hint="football game"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-24 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center cursor-pointer hover:scale-110 hover:bg-white/20 transition-all duration-500 group/play shadow-2xl">
                      <Play className="size-8 text-white fill-white ml-1 group-hover:scale-110 transition-transform" />
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 size-32 bg-primary/10 blur-3xl rounded-full -z-10 animate-pulse" />
                <div className="absolute -bottom-6 -left-6 size-48 bg-blue-500/10 blur-3xl rounded-full -z-10 animate-pulse" style={{ animationDelay: '1s' }} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
