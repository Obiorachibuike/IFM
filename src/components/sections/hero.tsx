
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ChevronRight, Zap } from "lucide-react";
import Image from "next/image";

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background with cinematic stadium image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImg?.imageUrl || ""}
          alt="Invincible FM Hero"
          fill
          className="object-cover opacity-40 grayscale-[0.5]"
          priority
          data-ai-hint="stadium football"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      </div>

      <div className="container relative z-10 px-4 mx-auto text-center lg:text-left flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-sm font-medium animate-pulse">
            <Zap className="size-4" />
            <span>GENESIS SEASON STARTING SOON</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">
            BECOME <span className="text-gradient">INVINCIBLE</span> <br />
            ON THE PITCH
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            The next generation of sports management. Build your legacy in a 
            high-octane economy powered by AI strategy and digital ownership.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <div className="flex w-full max-w-md bg-secondary/50 rounded-lg p-1 border border-border focus-within:border-primary/50 transition-colors">
              <Input 
                placeholder="Enter your email" 
                className="bg-transparent border-none focus-visible:ring-0 text-base"
              />
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md">
                Join Waitlist
                <ChevronRight className="size-4 ml-1" />
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground pt-4">
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              <span>10,000+ Drafted</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-primary animate-ping" />
              <span>Live Economy Dashboard</span>
            </div>
          </div>
        </div>

        {/* Floating Asymmetric Grid for value props */}
        <div className="flex-1 w-full max-w-xl animate-in fade-in slide-in-from-right duration-1000">
          <div className="grid grid-cols-2 gap-4 relative">
            <div className="col-span-1 mt-12">
              <div className="bg-card/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl animate-float">
                <h3 className="text-primary font-headline font-bold text-2xl mb-2">10B IFM</h3>
                <p className="text-sm text-muted-foreground">Total fixed supply ecosystem fueling the global competition.</p>
              </div>
            </div>
            <div className="col-span-1">
               <div className="bg-card/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl animate-float [animation-delay:1s]">
                <h3 className="text-accent font-headline font-bold text-2xl mb-2">AI ARCHITECT</h3>
                <p className="text-sm text-muted-foreground">Generate unique club ethos and winning strategies with GenAI.</p>
              </div>
            </div>
            <div className="col-span-2 mt-4">
               <div className="bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl flex items-center gap-6">
                <div className="size-16 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 shrink-0">
                  <Zap className="size-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-xl mb-1 text-white">Genesis Tier</h3>
                  <p className="text-sm text-muted-foreground">Exclusive perks for early adopters and stadium owners.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
