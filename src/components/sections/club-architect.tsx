"use client";

import { useState } from "react";
import { generateClubConcepts, type GenerateClubConceptsOutput } from "@/ai/flows/generate-club-concepts";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { GlassCard } from "@/components/ui/glass-card";
import { Loader2, Sparkles, Shield, Target, Users, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function FormattedContent({ content, accentColor = "primary" }: { content: string, accentColor?: string }) {
  const listItems = content.split(/\n?\d+\.\s+/).filter(item => item.trim().length > 0);
  
  if (listItems.length > 1) {
    return (
      <div className="space-y-4 mt-6">
        {listItems.map((item, index) => {
          const parts = item.split(':');
          const header = parts.length > 1 ? parts[0] : null;
          const text = parts.length > 1 ? parts.slice(1).join(':') : item;

          return (
            <div 
              key={index} 
              className={cn(
                "p-5 rounded-2xl bg-white/[0.02] border border-white/5 transition-all duration-500 group overflow-hidden relative",
                "hover:bg-white/[0.04] hover:border-white/10 hover:translate-x-1",
                accentColor === "primary" ? "hover:shadow-[0_0_20px_rgba(232,139,23,0.05)]" : "hover:shadow-[0_0_20px_rgba(59,130,246,0.05)]"
              )}
              style={{ animationDelay: `${index * 150}ms` }}
            >
               {/* Subtle gradient background on hover */}
               <div className={cn(
                 "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
                 accentColor === "primary" 
                  ? "bg-gradient-to-r from-primary/5 to-transparent" 
                  : "bg-gradient-to-r from-blue-500/5 to-transparent"
               )} />

               <div className="flex gap-5 items-start relative z-10">
                 <div className={cn(
                   "size-8 rounded-xl flex items-center justify-center shrink-0 text-[11px] font-black shadow-lg transition-transform group-hover:scale-110 duration-300",
                   accentColor === "primary" 
                    ? "bg-gradient-to-br from-[#E88B17] to-[#B82B14] text-black" 
                    : "bg-gradient-to-br from-blue-400 to-blue-600 text-white"
                 )}>
                    {index + 1}
                 </div>
                 <div className="space-y-1.5">
                    {header && (
                      <span className="text-[10px] font-black text-white uppercase tracking-[0.2em] block">
                        {header.replace(/\*\*/g, '')}
                      </span>
                    )}
                    <p className="text-[13px] text-white/60 leading-relaxed font-medium">
                      {text.trim()}
                    </p>
                 </div>
               </div>
            </div>
          );
        })}
      </div>
    );
  }

  return <p className="text-white/70 text-sm leading-relaxed font-medium">{content}</p>;
}

export function ClubArchitect() {
  const [style, setStyle] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateClubConceptsOutput | null>(null);

  const handleGenerate = async () => {
    if (!style) return;
    setLoading(true);
    setResult(null);
    try {
      const output = await generateClubConcepts({ preferredGameplayStyle: style });
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="architect" className="py-32 bg-background relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none translate-y-1/2 -translate-x-1/2" />
      
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          <div className="flex-1 space-y-10">
            <div className="space-y-6">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 font-bold px-4 py-1.5 text-[10px] tracking-[0.3em] uppercase animate-pulse">
                Neural Engine v2.0
              </Badge>
              <h2 className="text-5xl md:text-7xl font-headline font-bold leading-[1.1]">
                THE AI <br />
                <span className="text-gradient-primary">ARCHITECT</span>
              </h2>
              <p className="text-xl text-white/40 max-w-xl font-medium leading-relaxed">
                Define your football philosophy, and our Architect will draft your complete 
                club identity, from tactical strategies to squad ethos.
              </p>
            </div>
            
            <GlassCard className="p-10 space-y-8 border-white/5 bg-white/[0.02] backdrop-blur-2xl rounded-[2.5rem] relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rounded-[2.5rem]" />
              
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] block">
                    Playstyle Definition
                  </label>
                  <span className="text-[9px] font-bold text-white/20 uppercase tracking-widest">Awaiting Command</span>
                </div>
                <Textarea 
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  placeholder="e.g., High-pressing possession with focus on wing-play..."
                  className="min-h-[160px] bg-black/60 border-white/5 focus:border-primary/40 focus:ring-0 transition-all rounded-2xl resize-none text-white placeholder:text-white/10 text-base py-6 px-6"
                />
              </div>
              <Button 
                onClick={handleGenerate} 
                disabled={loading || !style}
                className={cn(
                  "w-full h-16 rounded-2xl font-black transition-all duration-500 uppercase tracking-[0.3em] text-[11px] relative overflow-hidden group/btn",
                  loading 
                    ? "bg-white/5 text-white/20" 
                    : "bg-primary text-black hover:bg-primary/90 shadow-[0_0_40px_rgba(232,139,23,0.2)] hover:shadow-[0_0_60px_rgba(232,139,23,0.3)] hover:-translate-y-1"
                )}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_2s_infinite] transition-transform" />
                <span className="flex items-center justify-center gap-3 relative z-10">
                  {loading ? <Loader2 className="size-5 animate-spin" /> : <Zap className="size-5 fill-current" />}
                  {loading ? "Constructing Identity..." : "Initialize Architecture"}
                </span>
              </Button>
            </GlassCard>
          </div>

          <div className="flex-1 w-full min-h-[600px] flex items-center justify-center relative">
            {!result && !loading ? (
              <div className="text-center p-20 border-2 border-dashed border-white/5 rounded-[4rem] w-full bg-white/[0.01] group hover:bg-white/[0.02] transition-colors duration-700">
                <div className="size-24 rounded-[2rem] bg-white/5 flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500">
                  <Target className="size-10 text-white/10" />
                </div>
                <h3 className="text-2xl font-headline font-bold text-white/20 mb-3 uppercase tracking-widest">Awaiting Neural Input</h3>
                <p className="text-white/10 text-sm font-bold uppercase tracking-[0.2em]">Input your tactical vision to proceed</p>
              </div>
            ) : loading ? (
              <div className="text-center space-y-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-[60px] animate-pulse" />
                  <Loader2 className="size-24 text-primary mx-auto animate-spin relative z-10" />
                  <Sparkles className="size-8 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce" />
                </div>
                <div className="space-y-3">
                  <p className="text-primary font-black uppercase tracking-[0.4em] text-xs animate-pulse">Mapping Tactical Neurons</p>
                  <div className="flex justify-center gap-1">
                    <div className="size-1 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="size-1 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: '200ms' }} />
                    <div className="size-1 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: '400ms' }} />
                  </div>
                </div>
              </div>
            ) : result ? (
              <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                <GlassCard className="border-l-[6px] border-l-primary bg-[#0A0A0A] p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] group hover:border-l-[8px] transition-all">
                  <div className="flex items-center gap-6 mb-2">
                    <div className="size-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                      <Target className="size-7 text-primary" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-primary uppercase tracking-[0.4em]">Sector 01</span>
                      <h4 className="font-headline font-bold text-white text-2xl uppercase tracking-wider">Tactical Strategy</h4>
                    </div>
                  </div>
                  <FormattedContent content={result.clubStrategy} accentColor="primary" />
                </GlassCard>

                <GlassCard className="border-l-[6px] border-l-blue-500 bg-[#0A0A0A] p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] group hover:border-l-[8px] transition-all">
                  <div className="flex items-center gap-6 mb-2">
                    <div className="size-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                      <Shield className="size-7 text-blue-500" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-blue-500 uppercase tracking-[0.4em]">Sector 02</span>
                      <h4 className="font-headline font-bold text-white text-2xl uppercase tracking-wider">Mascot Identity</h4>
                    </div>
                  </div>
                  <FormattedContent content={result.mascotConcept} accentColor="blue" />
                </GlassCard>

                <GlassCard className="border-l-[6px] border-l-white/20 bg-[#0A0A0A] p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] group hover:border-l-[8px] transition-all">
                  <div className="flex items-center gap-6 mb-2">
                    <div className="size-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                      <Users className="size-7 text-white" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.4em]">Sector 03</span>
                      <h4 className="font-headline font-bold text-white text-2xl uppercase tracking-wider">Squad Ethos</h4>
                    </div>
                  </div>
                  <FormattedContent content={result.squadEthos} accentColor="white" />
                </GlassCard>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </section>
  );
}
