"use client";

import { Button } from "@/components/ui/button";
import { Play, Shield, Activity, Cpu, Terminal } from "lucide-react";
import Image from "next/image";
import { useWaitlist } from "@/components/waitlist-context";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/reveal";

const hudStats = [
  { label: "BLOCKCHAIN", value: "MAINNET V1.0", icon: <Shield className="size-3 text-primary" /> },
  { label: "MANAGERS", value: "124,502", icon: <Activity className="size-3 text-primary" /> },
  { label: "ENGINE", value: "NEURAL-V8", icon: <Cpu className="size-3 text-primary" /> },
];

export function Hero() {
  const { openWaitlist } = useWaitlist();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/seed/invincible-portrait/1920/1080"
          alt="Invincible FM Hero"
          fill
          className="object-cover object-center sm:object-[center_20%] opacity-40 grayscale-[0.5]"
          priority
          data-ai-hint="football player"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        
        {/* HUD Elements Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-1/4 left-10 w-px h-64 bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0" />
          <div className="absolute bottom-1/4 right-10 w-px h-64 bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0" />
          <div className="absolute top-10 left-1/4 h-px w-64 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0" />
        </div>
      </div>

      <div className="container relative z-10 px-4 mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 max-w-3xl">
            <StaggerContainer className="space-y-10">
              <StaggerItem>
                <div className="inline-flex items-center gap-3 px-5 py-2 rounded-2xl bg-black/40 border border-primary/20 backdrop-blur-3xl shadow-[0_0_30px_rgba(232,139,23,0.1)]">
                  <div className="size-2 rounded-full bg-primary animate-ping" />
                  <span className="text-[10px] font-black tracking-[0.3em] text-white uppercase flex items-center gap-3">
                    <Terminal className="size-3 text-primary" />
                    Protocol Deployment: Active
                  </span>
                </div>
              </StaggerItem>

              <StaggerItem>
                <h1 className="text-6xl md:text-9xl font-headline font-bold leading-[0.9] tracking-tighter text-white">
                  BUILD. <br />
                  <span className="text-gradient-primary">COMPETE.</span> <br />
                  OWN.
                </h1>
              </StaggerItem>

              <StaggerItem>
                <p className="text-xl text-white/40 max-w-xl leading-relaxed font-medium border-l-2 border-primary/20 pl-8">
                  Invincible FM is the first neural-sim football manager. High-fidelity gameplay fused with a permanent digital ownership layer.
                </p>
              </StaggerItem>

              <StaggerItem>
                <div className="flex flex-wrap items-center gap-6">
                  <Button 
                    onClick={openWaitlist}
                    className="h-16 px-12 bg-primary text-black font-black uppercase tracking-[0.3em] rounded-2xl hover:bg-primary/90 transition-all shadow-[0_0_50px_rgba(232,139,23,0.3)] hover:scale-105 active:scale-95 relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
                    Access Protocol
                  </Button>
                  <Button variant="outline" className="h-16 px-10 bg-white/5 border-white/10 backdrop-blur-xl text-white font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-white/10 transition-all group">
                    <Play className="size-5 mr-3 fill-white group-hover:scale-125 transition-transform" />
                    The Simulator
                  </Button>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>

          {/* HUD Sidebar on the right */}
          <div className="hidden xl:flex flex-col gap-6 w-80">
            <Reveal direction="left" delay={0.5}>
              <div className="p-8 rounded-[2.5rem] bg-black/40 border border-white/5 backdrop-blur-3xl space-y-8 relative overflow-hidden group hover:border-primary/20 transition-all duration-700">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="space-y-6">
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Node Status</span>
                  <div className="space-y-6">
                    {hudStats.map((stat, i) => (
                      <div key={i} className="flex items-center justify-between group/stat">
                        <div className="flex items-center gap-3">
                          <div className="size-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center group-hover/stat:border-primary/30 transition-all">
                            {stat.icon}
                          </div>
                          <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{stat.label}</span>
                        </div>
                        <span className="text-[11px] font-black text-white">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">Global Stability</span>
                    <span className="text-[10px] font-bold text-green-500">99.9%</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-[99.9%] bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.7}>
               <div className="p-6 rounded-[2rem] bg-primary/5 border border-primary/10 backdrop-blur-3xl flex items-center gap-4">
                  <div className="size-10 rounded-xl bg-primary flex items-center justify-center shadow-lg">
                    <Terminal className="size-5 text-black" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black text-primary uppercase tracking-widest">Latest Block</span>
                    <span className="text-[11px] font-mono font-bold text-white/60">0x8B...2E4A</span>
                  </div>
               </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}