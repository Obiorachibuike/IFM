"use client";

import { Nav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/reveal";
import { Roadmap } from "@/components/sections/roadmap";
import { VisionSection } from "@/components/sections/vision";
import { Trophy, Users, Shield, Rocket, Target, Globe } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const values = [
  {
    icon: <Target className="size-6" />,
    title: "Football-First",
    description: "Our engine is built by football fans for football fans. Tactics and strategy always come before speculation.",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    icon: <Shield className="size-6" />,
    title: "True Ownership",
    description: "Every player and asset you earn is yours. Digital ownership is the bedrock of our long-term progression system.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: <Globe className="size-6" />,
    title: "Global Community",
    description: "Compete with managers across the globe in a unified, transparent football ecosystem.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  }
];

export default function AboutPage() {
  return (
    <main className="min-h-screen selection:bg-primary/30 overflow-x-hidden">
      <Nav />

      <div className="pt-20">
        {/* About Hero */}
        <section className="relative py-32 overflow-hidden">
          <div className="container px-4 mx-auto relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <Reveal delay={0.2} duration={1.5}>
                <div className="flex items-center justify-center gap-3">
                  <div className="h-px w-10 bg-primary/40" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Our Mission</span>
                  <div className="h-px w-10 bg-primary/40" />
                </div>
              </Reveal>
              
              <Reveal delay={0.4} scale={0.95} duration={1.5}>
                <h1 className="text-6xl md:text-8xl font-headline font-bold leading-[1.05] tracking-tight text-white">
                  Defining the <span className="text-gradient-primary">future</span> of <br />
                  football management.
                </h1>
              </Reveal>

              <Reveal delay={0.6} direction="up" distance={20} duration={1.5}>
                <p className="text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed">
                  Invincible FM was founded on a simple premise: football games should be about management skill, tactical depth, and the pride of building a legacy.
                </p>
              </Reveal>
            </div>
          </div>
          
          {/* Background Decorative Logo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none -z-0">
            <div className="size-[800px] border-[60px] border-white/20 rounded-full animate-rotate-slow" />
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-24 container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <Reveal direction="right" duration={1.5}>
              <div className="space-y-10">
                <div className="space-y-6">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">The Philosophy</span>
                  <h2 className="text-4xl md:text-6xl font-headline font-bold text-white leading-tight">
                    Built for <span className="text-gradient-blue">ambition.</span><br />
                    Powered by <span className="text-white">innovation.</span>
                  </h2>
                  <p className="text-white/40 text-lg font-medium leading-relaxed">
                    Most games reset your progress. In IFM, your club is a persistent digital empire. We combine a high-fidelity sports simulation with a sustainable economy to reward the world's best managers.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-primary/20 transition-all group">
                    <Trophy className="size-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="text-xl font-headline font-bold text-white mb-2">Competitive Integrity</h4>
                    <p className="text-sm text-white/40 leading-relaxed font-medium">Fair play and tactical skill are the only path to the top flight.</p>
                  </div>
                  <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-blue-500/20 transition-all group">
                    <Users className="size-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="text-xl font-headline font-bold text-white mb-2">Manager Governance</h4>
                    <p className="text-sm text-white/40 leading-relaxed font-medium">Founding managers shape the future of the IFM ecosystem.</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" duration={1.5} className="relative">
              <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 group shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/about-stadium/1000/1000" 
                  alt="IFM Vision" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-[5s]"
                  data-ai-hint="football stadium"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-24 bg-white/[0.01]">
          <div className="container px-4 mx-auto">
            <Reveal className="text-center mb-16 space-y-4">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Our Pillars</span>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-white">The IFM Manifesto</h2>
            </Reveal>
            
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, idx) => (
                <StaggerItem key={idx}>
                  <div className="p-10 rounded-[2.5rem] bg-[#0A0A0A]/60 backdrop-blur-md border border-white/5 hover:border-white/10 transition-all duration-500 group h-full">
                    <div className={cn("size-14 rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform duration-500", value.bg, value.color)}>
                      {value.icon}
                    </div>
                    <h3 className="text-2xl font-headline font-bold text-white mb-4">{value.title}</h3>
                    <p className="text-white/40 leading-relaxed font-medium">{value.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Roadmap Integration */}
        <Reveal>
          <Roadmap />
        </Reveal>

        {/* Reusing Vision Section for depth */}
        <Reveal>
          <VisionSection />
        </Reveal>

        <Footer />
      </div>
    </main>
  );
}
