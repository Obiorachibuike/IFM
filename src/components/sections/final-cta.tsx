"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useWaitlist } from "@/components/waitlist-context";

export function FinalCTA() {
  const { openWaitlist } = useWaitlist();

  return (
    <section className="py-12 container px-4 mx-auto">
      <div className="relative w-full aspect-[21/9] md:aspect-[21/7] rounded-[2.5rem] overflow-hidden border border-white/10 group shadow-2xl">
        {/* Background Image */}
        <Image
          src="https://picsum.photos/seed/ifm-empire/1920/800"
          alt="Football Empire"
          fill
          className="object-cover opacity-60"
          data-ai-hint="football stadium"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-16 space-y-6 md:space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-px w-4 bg-primary" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">Early Access</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-headline font-bold leading-tight max-w-2xl">
              This is more than a game. <br />
              <span className="text-gradient-primary">This is your football empire.</span>
            </h2>
            <p className="text-white/60 text-sm md:text-base font-medium max-w-xl leading-relaxed">
              Join the IFM waitlist, explore Genesis access, follow ecosystem development, and position yourself before the platform fully opens.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button 
              onClick={openWaitlist}
              className="h-12 px-8 bg-primary text-black font-bold uppercase tracking-widest rounded-full hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(232,139,23,0.3)]"
            >
              Join Waitlist
            </Button>
            <Button 
              onClick={openWaitlist}
              variant="outline" className="h-12 px-8 bg-white/5 border-white/10 backdrop-blur-md text-white font-bold uppercase tracking-widest rounded-full hover:bg-white/10 transition-all"
            >
              Explore Genesis
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
