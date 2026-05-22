
"use client";

import { useState } from "react";
import { generateClubConcepts, type GenerateClubConceptsOutput } from "@/ai/flows/generate-club-concepts";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { GlassCard } from "@/components/ui/glass-card";
import { Loader2, Sparkles, Shield, Target, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

function FormattedContent({ content }: { content: string }) {
  // Regex to split by numbered list pattern (e.g., "1. ", "2. ")
  const listItems = content.split(/\n?\d+\.\s+/).filter(item => item.trim().length > 0);
  
  if (listItems.length > 1) {
    return (
      <div className="space-y-3 mt-4">
        {listItems.map((item, index) => {
          // Handle potential markdown bolding or headers within the item
          // Format often looks like "**Title:** Description"
          const parts = item.split(':');
          const header = parts.length > 1 ? parts[0] : null;
          const text = parts.length > 1 ? parts.slice(1).join(':') : item;

          return (
            <div key={index} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-primary/20 transition-all group">
               <div className="flex gap-4 items-start">
                 <div className="size-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-[10px] font-bold text-primary shadow-[0_0_10px_rgba(232,139,23,0.1)]">
                    {index + 1}
                 </div>
                 <div className="space-y-1">
                    {header && (
                      <span className="text-[10px] font-black text-white uppercase tracking-[0.1em] block">
                        {header.replace(/\*\*/g, '')}
                      </span>
                    )}
                    <p className="text-xs text-white/50 leading-relaxed font-medium">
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

  return <p className="text-muted-foreground text-sm leading-relaxed">{content}</p>;
}

export function ClubArchitect() {
  const [style, setStyle] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateClubConceptsOutput | null>(null);

  const handleGenerate = async () => {
    if (!style) return;
    setLoading(true);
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
    <section id="architect" className="py-24 bg-background relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
      
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 font-bold px-3 py-1 text-[10px] tracking-widest uppercase">
                AI Powered Agent
              </Badge>
              <h2 className="text-5xl md:text-6xl font-headline font-bold leading-tight">
                AI CLUB <span className="text-primary">ARCHITECT</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl font-medium">
                Define your football philosophy, and our Architect will draft your complete 
                club identity, from tactical strategies to squad ethos.
              </p>
            </div>
            
            <GlassCard className="p-8 space-y-6 border-white/5 bg-[#0A0A0A]/50 backdrop-blur-xl">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] block">
                  Define Your Playstyle
                </label>
                <Textarea 
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  placeholder="e.g., High-pressing possession with focus on wing-play..."
                  className="min-h-[140px] bg-black/40 border-white/5 focus:border-primary/30 transition-all rounded-2xl resize-none text-white placeholder:text-white/20"
                />
              </div>
              <Button 
                onClick={handleGenerate} 
                disabled={loading || !style}
                className="w-full bg-primary text-black font-bold h-14 rounded-2xl hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(232,139,23,0.2)] uppercase tracking-[0.2em] text-[10px]"
              >
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                {loading ? "ARCHITECTING CLUB..." : "DRAFT CLUB IDENTITY"}
              </Button>
            </GlassCard>
          </div>

          <div className="flex-1 w-full min-h-[500px] flex items-center justify-center">
            {!result && !loading ? (
              <div className="text-center p-16 border-2 border-dashed border-white/5 rounded-[3rem] w-full bg-white/[0.01]">
                <div className="size-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
                  <Target className="size-8 text-white/10" />
                </div>
                <h3 className="text-xl font-headline font-bold text-white/30 mb-2">Awaiting Input</h3>
                <p className="text-white/20 text-sm font-medium">Draft your playstyle to generate concepts.</p>
              </div>
            ) : loading ? (
              <div className="text-center space-y-6">
                <div className="relative">
                  <Loader2 className="size-16 text-primary mx-auto animate-spin" />
                  <Sparkles className="size-6 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <p className="text-primary font-black uppercase tracking-[0.3em] text-[10px] animate-pulse">Consulting Algorithms</p>
                  <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest">Building your football empire...</p>
                </div>
              </div>
            ) : result ? (
              <div className="w-full space-y-6 animate-in fade-in slide-in-from-right-8 duration-700">
                <GlassCard className="border-l-4 border-l-primary bg-[#0A0A0A] p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="size-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <Target className="size-5 text-primary" />
                    </div>
                    <div>
                      <span className="text-[8px] font-bold text-primary uppercase tracking-[0.3em]">Module 01</span>
                      <h4 className="font-headline font-bold text-white text-lg uppercase tracking-wider">Tactical Strategy</h4>
                    </div>
                  </div>
                  <FormattedContent content={result.clubStrategy} />
                </GlassCard>

                <GlassCard className="border-l-4 border-l-[hsl(var(--brand-blue))] bg-[#0A0A0A] p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="size-10 rounded-xl bg-[hsl(var(--brand-blue))]/10 border border-[hsl(var(--brand-blue))]/20 flex items-center justify-center">
                      <Shield className="size-5 text-[hsl(var(--brand-blue))]" />
                    </div>
                    <div>
                      <span className="text-[8px] font-bold text-[hsl(var(--brand-blue))] uppercase tracking-[0.3em]">Module 02</span>
                      <h4 className="font-headline font-bold text-white text-lg uppercase tracking-wider">Mascot Concept</h4>
                    </div>
                  </div>
                  <FormattedContent content={result.mascotConcept} />
                </GlassCard>

                <GlassCard className="border-l-4 border-l-white/20 bg-[#0A0A0A] p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <Users className="size-5 text-white" />
                    </div>
                    <div>
                      <span className="text-[8px] font-bold text-white/40 uppercase tracking-[0.3em]">Module 03</span>
                      <h4 className="font-headline font-bold text-white text-lg uppercase tracking-wider">Squad Ethos</h4>
                    </div>
                  </div>
                  <FormattedContent content={result.squadEthos} />
                </GlassCard>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
