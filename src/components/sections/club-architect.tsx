
"use client";

import { useState } from "react";
import { generateClubConcepts, type GenerateClubConceptsOutput } from "@/ai/flows/generate-club-concepts";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { GlassCard } from "@/components/ui/glass-card";
import { Loader2, Sparkles, Shield, Target, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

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
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="flex-1 space-y-6">
            <Badge variant="secondary" className="text-primary font-bold px-3 py-1">GENAI POWERED</Badge>
            <h2 className="text-4xl md:text-5xl font-headline font-bold">AI CLUB <span className="text-primary">ARCHITECT</span></h2>
            <p className="text-lg text-muted-foreground">
              Define your playstyle, and our AI Architect will draft your complete 
              club identity, from tactical strategies to mascot personas and squad ethos.
            </p>
            
            <GlassCard className="space-y-4">
              <label className="text-sm font-medium text-white/80 block">Describe your gameplay style (e.g., "Aggressive counter-attack", "Possession based", "Youth development focused")</label>
              <Textarea 
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                placeholder="Describe how you want your club to dominate..."
                className="min-h-[120px] bg-background/50 border-white/10"
              />
              <Button 
                onClick={handleGenerate} 
                disabled={loading || !style}
                className="w-full bg-primary text-primary-foreground font-bold h-12 hover:bg-primary/90"
              >
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                {loading ? "ARCHITECTING..." : "DRAFT CLUB CONCEPT"}
              </Button>
            </GlassCard>
          </div>

          <div className="flex-1 w-full min-h-[400px] flex items-center justify-center">
            {!result && !loading ? (
              <div className="text-center p-12 border-2 border-dashed border-white/5 rounded-3xl w-full">
                <Sparkles className="size-16 text-muted/30 mx-auto mb-4" />
                <p className="text-muted-foreground italic">Enter your style to see the magic happen...</p>
              </div>
            ) : loading ? (
              <div className="text-center space-y-4">
                <Loader2 className="size-12 text-primary mx-auto animate-spin" />
                <p className="text-primary font-medium animate-pulse">Consulting the football algorithms...</p>
              </div>
            ) : result ? (
              <div className="w-full space-y-6 animate-in zoom-in duration-500">
                <GlassCard className="border-l-4 border-l-primary">
                  <div className="flex items-center gap-3 mb-3">
                    <Target className="size-5 text-primary" />
                    <h4 className="font-headline font-bold text-white uppercase tracking-wider">Tactical Strategy</h4>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{result.clubStrategy}</p>
                </GlassCard>

                <GlassCard className="border-l-4 border-l-accent">
                  <div className="flex items-center gap-3 mb-3">
                    <Shield className="size-5 text-accent" />
                    <h4 className="font-headline font-bold text-white uppercase tracking-wider">Mascot Concept</h4>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{result.mascotConcept}</p>
                </GlassCard>

                <GlassCard className="border-l-4 border-l-white/40">
                  <div className="flex items-center gap-3 mb-3">
                    <Users className="size-5 text-white" />
                    <h4 className="font-headline font-bold text-white uppercase tracking-wider">Squad Ethos</h4>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{result.squadEthos}</p>
                </GlassCard>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
