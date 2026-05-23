"use client";

import { Nav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/reveal";
import { GenesisGallery } from "@/components/sections/gallery";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Zap, TrendingUp, Users, Crown, Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";

const comparisonData = [
  { feature: "Beta Access Priority", academy: "Standard", pro: "High", elite: "Ultra", invincible: "Instant" },
  { feature: "Starting Squad Quality", academy: "Bronze", pro: "Silver+", elite: "Gold+", invincible: "Legendary" },
  { feature: "Marketplace Fee Rebate", academy: "0%", pro: "5%", elite: "15%", invincible: "25%" },
  { feature: "Stadium Governance", academy: "None", pro: "Standard", elite: "Premium", invincible: "Council" },
  { feature: "Founder Airdrops", academy: "Limited", pro: "Standard", elite: "Enhanced", invincible: "Lifetime" },
];

export default function GenesisPage() {
  return (
    <main className="min-h-screen selection:bg-primary/30 overflow-x-hidden">
      <Nav />

      <div className="pt-20">
        {/* Genesis Hero */}
        <section className="relative py-32 overflow-hidden border-b border-white/5">
          <div className="container px-4 mx-auto relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-10">
              <Reveal delay={0.2} duration={1.5}>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-xl mb-4">
                  <Sparkles className="size-3.5 text-primary animate-pulse" />
                  <span className="text-[10px] font-black tracking-[0.2em] text-primary uppercase">
                    The Founding Era is Here
                  </span>
                </div>
              </Reveal>
              
              <Reveal delay={0.4} scale={0.95} duration={1.5}>
                <h1 className="text-6xl md:text-8xl font-headline font-bold leading-[1.05] tracking-tight text-white">
                  Founding <span className="text-gradient-primary">Assets.</span><br />
                  Permanent <span className="text-white">Utility.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.6} direction="up" distance={20} duration={1.5}>
                <p className="text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed">
                  Genesis NFTs are the cornerstone of the IFM ecosystem. Limited to four tiers, these assets provide founding managers with permanent competitive advantages and a stake in the football empire.
                </p>
              </Reveal>

              <Reveal delay={0.8} direction="up" duration={1.5}>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button className="h-16 px-12 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-full hover:bg-primary/90 transition-all shadow-[0_0_40px_rgba(232,139,23,0.3)]">
                    Connect to Mint
                  </Button>
                  <Button variant="outline" className="h-16 px-12 bg-white/5 border-white/10 text-white font-black uppercase tracking-[0.2em] rounded-full hover:bg-white/10">
                    View on Marketplace
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
          
          {/* Animated background decoration */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent -z-0" />
          <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-blue-500/5 to-transparent -z-0" />
        </section>

        {/* Tier Gallery Section */}
        <GenesisGallery />

        {/* Deep Utility Comparison */}
        <section className="py-24 container px-4 mx-auto">
          <div className="max-w-4xl mx-auto space-y-16">
            <Reveal className="text-center space-y-4">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">The Breakdown</span>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-white">Utility Comparison</h2>
            </Reveal>

            <Reveal direction="up" duration={1.5}>
              <div className="rounded-[2.5rem] bg-[#0A0A0A]/60 backdrop-blur-md border border-white/5 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/5 bg-white/[0.02]">
                        <th className="p-8 text-[10px] font-black uppercase tracking-widest text-white/30">Feature</th>
                        <th className="p-8 text-[10px] font-black uppercase tracking-widest text-[#82C43C]">Academy</th>
                        <th className="p-8 text-[10px] font-black uppercase tracking-widest text-[#00C2FF]">Professional</th>
                        <th className="p-8 text-[10px] font-black uppercase tracking-widest text-[#9B51E0]">Elite</th>
                        <th className="p-8 text-[10px] font-black uppercase tracking-widest text-primary">Invincible</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonData.map((row, idx) => (
                        <tr key={idx} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors">
                          <td className="p-8 text-sm font-bold text-white/60">{row.feature}</td>
                          <td className="p-8 text-sm font-medium text-white/40">{row.academy}</td>
                          <td className="p-8 text-sm font-medium text-white/40">{row.pro}</td>
                          <td className="p-8 text-sm font-medium text-white/40">{row.elite}</td>
                          <td className="p-8 text-sm font-black text-primary">{row.invincible}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Digital Governance */}
        <section className="py-24 bg-white/[0.01]">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <Reveal direction="right" duration={1.5}>
                <div className="space-y-10">
                  <div className="space-y-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Founder Status</span>
                    <h2 className="text-4xl md:text-6xl font-headline font-bold text-white leading-tight">
                      More than a collectible. <br />
                      <span className="text-gradient-blue">A seat at the table.</span>
                    </h2>
                    <p className="text-white/40 text-lg font-medium leading-relaxed">
                      Invincible tier managers don't just play; they govern. Founders hold voting weight in ecosystem upgrades, stadium expansions, and seasonal competition formats.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-primary/20 transition-all group">
                      <Crown className="size-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                      <h4 className="text-xl font-headline font-bold text-white mb-2">Legacy Voting</h4>
                      <p className="text-sm text-white/40 leading-relaxed font-medium">Weighted governance for top-tier asset holders.</p>
                    </div>
                    <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-blue-500/20 transition-all group">
                      <Users className="size-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
                      <h4 className="text-xl font-headline font-bold text-white mb-2">Private Council</h4>
                      <p className="text-sm text-white/40 leading-relaxed font-medium">Direct access to the core development roadmap.</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="left" duration={1.5}>
                <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 group shadow-2xl">
                  <Image 
                    src="https://picsum.photos/seed/genesis-council/1000/1000" 
                    alt="Genesis Council" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-[5s] opacity-60"
                    data-ai-hint="futuristic boardroom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                    <div className="space-y-4">
                      <div className="size-20 rounded-3xl bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto backdrop-blur-xl animate-float">
                        <Crown className="size-10 text-primary" />
                      </div>
                      <h3 className="text-2xl font-headline font-bold text-white">The Invincible Council</h3>
                      <p className="text-sm text-white/60 font-medium">Reserved for Genesis Invincible Tier Holders</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
