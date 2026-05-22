
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle } from "lucide-react";

const roadmapData = [
  {
    phase: "Phase 1",
    title: "Genesis Ignition",
    items: ["Genesis Mint", "AI Architect Beta", "Waitlist Launch"],
    status: "completed",
    date: "Q1 2024"
  },
  {
    phase: "Phase 2",
    title: "League Engine",
    items: ["Alpha Sports Engine", "PvP Matchmaking", "IFM Staking"],
    status: "active",
    date: "Q2 2024"
  },
  {
    phase: "Phase 3",
    title: "Global Arena",
    items: ["Mobile App Launch", "Tournaments", "Stadium Ownership"],
    status: "upcoming",
    date: "Q3 2024"
  },
  {
    phase: "Phase 4",
    title: "Meta-Evolution",
    items: ["DAO Governance", "Multi-Sport Expansion", "VR Experience"],
    status: "upcoming",
    date: "Q4 2024"
  }
];

export function Roadmap() {
  return (
    <section className="py-24 bg-card/10 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4">GAMEPLAY <span className="text-primary">ROADMAP</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">The path to becoming Invincible. Explore the developmental milestones of our sports engine and global economy.</p>
        </div>

        <div className="relative">
          {/* Horizontal Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-white/5 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {roadmapData.map((item, idx) => (
              <div key={idx} className="relative z-10">
                {/* Visual marker on line */}
                <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                  {item.status === 'completed' ? (
                    <div className="size-6 rounded-full bg-green-500 flex items-center justify-center">
                      <CheckCircle2 className="size-4 text-white" />
                    </div>
                  ) : item.status === 'active' ? (
                    <div className="size-8 rounded-full bg-primary flex items-center justify-center animate-pulse">
                      <Circle className="size-4 text-white fill-white" />
                    </div>
                  ) : (
                    <div className="size-4 rounded-full bg-white/20" />
                  )}
                </div>

                <GlassCard className={`h-full border-t-4 ${
                  item.status === 'completed' ? 'border-t-green-500/50' : 
                  item.status === 'active' ? 'border-t-primary' : 'border-t-white/10'
                }`}>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{item.date}</span>
                    <Badge variant={item.status === 'active' ? 'default' : 'secondary'} className="text-[10px]">
                      {item.status.toUpperCase()}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-headline font-bold mb-6">{item.title}</h3>
                  <ul className="space-y-3">
                    {item.items.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className={`size-1.5 rounded-full ${item.status === 'completed' ? 'bg-green-500' : 'bg-primary'}`} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
