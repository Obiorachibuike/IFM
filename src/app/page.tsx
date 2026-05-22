
import { Hero } from "@/components/sections/hero";
import { ClubArchitect } from "@/components/sections/club-architect";
import { EconomyDashboard } from "@/components/sections/economy";
import { GenesisGallery } from "@/components/sections/gallery";
import { Roadmap } from "@/components/sections/roadmap";
import { Footer } from "@/components/sections/footer";
import { Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-primary/30">
      {/* Sticky Header Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-md border-b border-white/5">
        <div className="container px-4 mx-auto h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="size-6 text-primary fill-primary" />
            <span className="text-xl font-headline font-bold tracking-tighter">INVINCIBLE FM</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest">Home</a>
            <a href="#architect" className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest">Architect</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest">Genesis</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest">Roadmap</a>
          </div>
          <button className="bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-md text-sm font-bold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-all">
            Join Waitlist
          </button>
        </div>
      </nav>

      <Hero />
      <ClubArchitect />
      <EconomyDashboard />
      <GenesisGallery />
      <Roadmap />
      <Footer />
    </main>
  );
}
