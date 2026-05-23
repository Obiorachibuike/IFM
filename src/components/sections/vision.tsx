"use client";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const visionPillars = [
  {
    id: "vision",
    label: "VISION",
    title: "Invincible Football Manager",
    description: "A football-first ecosystem built to merge strategy gameplay, digital ownership, and long-term progression.",
    borderColor: "border-l-[#E88B17]",
    labelColor: "text-[#E88B17]",
  },
  {
    id: "genesis",
    label: "GENESIS",
    title: "Four Access Tiers",
    description: "Academy to Invincible — designed to segment ambition, access, and competitive positioning inside the IFM universe.",
    borderColor: "border-l-[#00C2FF]",
    labelColor: "text-[#00C2FF]",
  },
  {
    id: "economy",
    label: "ECONOMY",
    title: "10B IFM Supply",
    description: "A utility layer designed to power core platform actions across transfers, upgrades, competitions, and marketplace flows.",
    borderColor: "border-l-[#9B51E0]",
    labelColor: "text-[#9B51E0]",
  }
];

export function VisionSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="vision" className="py-24 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        {/* Header with refined intersection animations */}
        <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-3">
              <motion.div 
                initial={{ scaleX: 0, originX: 1, opacity: 0 }}
                animate={isHeaderInView ? { scaleX: 1, opacity: 1 } : {}}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-[1px] w-10 bg-primary/40" 
              />
              <motion.span 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isHeaderInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60"
              >
                ABOUT IFM
              </motion.span>
              <motion.div 
                initial={{ scaleX: 0, originX: 0, opacity: 0 }}
                animate={isHeaderInView ? { scaleX: 1, opacity: 1 } : {}}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-[1px] w-10 bg-primary/40" 
              />
            </div>
            <Reveal direction="right" delay={0.3} duration={1.2}>
              <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight text-white">
                Vision, credibility, and <span className="text-primary">real ambition.</span>
              </h2>
            </Reveal>
            <Reveal direction="right" delay={0.5} duration={1.2}>
              <p className="text-white/40 text-sm md:text-base font-medium max-w-lg leading-relaxed">
                IFM is not a loose concept. It is a serious football gaming ecosystem with a defined structure.
              </p>
            </Reveal>
          </div>
          <Reveal direction="up" delay={0.7} duration={1.2}>
            <Button className="rounded-full px-8 py-6 bg-white/5 border border-white/10 hover:bg-white/10 text-[10px] font-bold uppercase tracking-[0.2em] transition-all">
              Meet The Project
            </Button>
          </Reveal>
        </div>

        {/* Pillars sliding in from the left (direction="right") */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visionPillars.map((pillar, idx) => (
            <Reveal key={pillar.id} direction="right" delay={0.2 * idx} distance={40} duration={1.2}>
              <div className={cn(
                "p-8 rounded-[2rem] bg-[#0A0A0A]/60 backdrop-blur-sm border border-white/5 h-full flex flex-col space-y-6 transition-all hover:bg-white/[0.02]",
                "border-l-4", pillar.borderColor
              )}>
                <div className="space-y-4">
                  <span className={cn("text-[10px] font-bold uppercase tracking-[0.3em]", pillar.labelColor)}>
                    {pillar.label}
                  </span>
                  <h3 className="text-xl font-headline font-bold text-white leading-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed font-medium">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
