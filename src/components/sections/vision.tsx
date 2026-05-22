
"use client";

import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const tableRows = [
  { no: 1, team: "TEAM NAME A", p: 34, w: 27, d: 4, l: 3, gd: 52, pts: 85, type: 'top' },
  { no: 2, team: "TEAM NAME B", p: 34, w: 26, d: 6, l: 2, gd: 48, pts: 84, type: 'mid' },
  { no: 3, team: "TEAM NAME C", p: 34, w: 20, d: 7, l: 7, gd: 28, pts: 67, type: 'mid' },
  { no: 4, team: "TEAM NAME D", p: 34, w: 20, d: 12, l: 7, gd: 40, pts: 66, type: 'mid' },
  { no: 5, team: "TEAM NAME E", p: 34, w: 18, d: 10, l: 6, gd: 33, pts: 55, type: 'mid' },
  { no: 6, team: "TEAM NAME F", p: 34, w: 15, d: 9, l: 9, gd: 17, pts: 54, type: 'mid' },
  { no: 18, team: "TEAM NAME R", p: 34, w: 5, d: 8, l: 15, gd: -25, pts: 25, type: 'bottom' },
  { no: 19, team: "TEAM NAME S", p: 34, w: 7, d: 6, l: 23, gd: -41, pts: 21, type: 'bottom' },
  { no: 20, team: "TEAM NAME T", p: 34, w: 5, d: 2, l: 27, gd: -49, pts: 17, type: 'bottom' },
];

export function VisionSection() {
  const stadiumImg = PlaceHolderImages.find(img => img.id === 'vision-stadium');

  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-2">
              <div className="h-[1px] w-4 bg-primary" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">About IFM</span>
              <div className="h-[1px] w-4 bg-primary" />
            </div>
            <h2 className="text-5xl md:text-6xl font-headline font-bold leading-tight">
              Vision, credibility, and <span className="text-primary">real ambition.</span>
            </h2>
            <p className="text-white/40 text-sm font-medium max-w-lg leading-relaxed">
              IFM is not a loose concept. It is a serious football gaming ecosystem with a defined structure.
            </p>
          </div>
          <Button className="rounded-full px-8 py-6 bg-[#1A1A1A] border border-white/10 hover:bg-white/10 text-xs font-bold uppercase tracking-widest transition-all">
            Meet The Project
          </Button>
        </div>

        {/* Cinematic Visual with League Table */}
        <div className="relative w-full aspect-[21/10] rounded-[2.5rem] overflow-hidden border border-white/10 mb-12 group shadow-2xl">
          {stadiumImg?.imageUrl && (
            <Image 
              src={stadiumImg.imageUrl} 
              alt="Vision Stadium" 
              fill 
              className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
              data-ai-hint="stadium arena"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          
          {/* Soccer League Table Overlay */}
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl bg-[#050505]/90 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden shadow-2xl">
              <div className="bg-[#111] p-3 border-b border-white/10 flex items-center gap-2">
                <div className="size-3 rounded-full bg-primary" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">Soccer League Table</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[10px] text-left">
                  <thead>
                    <tr className="bg-white/5 text-white/40 font-bold uppercase tracking-tighter border-b border-white/5">
                      <th className="p-3">No</th>
                      <th className="p-3">TEAM</th>
                      <th className="p-3 text-center">P</th>
                      <th className="p-3 text-center">W</th>
                      <th className="p-3 text-center">D</th>
                      <th className="p-3 text-center">L</th>
                      <th className="p-3 text-center">GD</th>
                      <th className="p-3 text-center">PTS</th>
                    </tr>
                  </thead>
                  <tbody className="font-bold">
                    {tableRows.map((row, idx) => (
                      <tr 
                        key={idx} 
                        className={`border-b border-white/5 transition-colors ${
                          row.type === 'top' ? 'bg-[#98A329]/20 text-[#D4E43F]' : 
                          row.type === 'bottom' ? 'bg-destructive/10 text-destructive' : 
                          'text-white/80'
                        }`}
                      >
                        <td className="p-3">{row.no}</td>
                        <td className="p-3">{row.team}</td>
                        <td className="p-3 text-center">{row.p}</td>
                        <td className="p-3 text-center">{row.w}</td>
                        <td className="p-3 text-center">{row.d}</td>
                        <td className="p-3 text-center">{row.l}</td>
                        <td className="p-3 text-center">{row.gd}</td>
                        <td className="p-3 text-center">{row.pts}</td>
                      </tr>
                    ))}
                    {/* Ellipsis separator for mid items */}
                    <tr className="bg-white/[0.02]">
                        <td colSpan={8} className="p-1 text-center text-white/20">...</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Three Pillar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Vision Pillar */}
          <GlassCard className="border-l-4 border-l-primary bg-[#0A0A0A] hover:-translate-y-2">
            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">Vision</span>
              <h3 className="text-xl font-headline font-bold text-white">Invincible Football Manager</h3>
              <p className="text-xs text-white/40 leading-relaxed font-medium">
                A football-first ecosystem built to merge strategy gameplay, digital ownership, and long-term progression.
              </p>
            </div>
          </GlassCard>

          {/* Genesis Pillar */}
          <GlassCard className="border-l-4 border-l-[#00C2FF] bg-[#0A0A0A] hover:-translate-y-2">
            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#00C2FF]/80">Genesis</span>
              <h3 className="text-xl font-headline font-bold text-white">Four Access Tiers</h3>
              <p className="text-xs text-white/40 leading-relaxed font-medium">
                Academy to Invincible — designed to segment ambition, access, and competitive positioning inside the IFM universe.
              </p>
            </div>
          </GlassCard>

          {/* Economy Pillar */}
          <GlassCard className="border-l-4 border-l-[#9B51E0] bg-[#0A0A0A] hover:-translate-y-2">
            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B51E0]/80">Economy</span>
              <h3 className="text-xl font-headline font-bold text-white">10B IFM Supply</h3>
              <p className="text-xs text-white/40 leading-relaxed font-medium">
                A utility layer designed to power core platform actions across transfers, upgrades, competitions, and marketplace flows.
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
