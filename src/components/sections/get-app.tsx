
"use client";

import { Badge } from "@/components/ui/badge";
import { ShieldCheck } from "lucide-react";
import { useWaitlist } from "@/components/waitlist-context";

export function GetApp() {
  const { openWaitlist } = useWaitlist();

  return (
    <section id="mobile" className="py-32 bg-background relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container px-4 mx-auto text-center relative z-10">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="flex items-center justify-center gap-3">
             <div className="h-px w-6 bg-primary/40" />
             <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Get the App</span>
             <div className="h-px w-6 bg-primary/40" />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-headline font-bold leading-tight tracking-tight">
            Take IFM anywhere.<br />
            <span className="text-[hsl(var(--brand-blue))]">Your club never sleeps.</span>
          </h2>
          
          <p className="text-white/40 text-sm md:text-base font-medium max-w-lg mx-auto leading-relaxed">
            Manage your squad, monitor leagues, and execute transfers on the go. Available soon on iOS and Android.
          </p>

          <div className="flex flex-col items-center gap-4 pt-8">
            {/* App Store Card */}
            <div className="group relative w-full max-w-[440px] p-8 rounded-[2.5rem] bg-[#0A0A0A] border border-white/5 flex items-center justify-between hover:border-white/10 transition-all cursor-not-allowed">
              <div className="flex items-center gap-6">
                <svg className="size-12 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91 1.65.07 2.87.67 3.6 1.76-1.46.88-2.22 2.11-2.2 3.81.02 2.05 1.78 3.03 3.44 3.55-.13.33-.3.65-.49.97zM13 3.5c.73-.89 1.22-2.11 1.09-3.32-1.04.04-2.3.69-3.05 1.56-.67.77-1.26 2.01-1.1 3.2 1.16.09 2.33-.55 3.06-1.44z" />
                </svg>
                <div className="text-left space-y-1">
                  <p className="text-sm font-medium text-white/60">Download on the</p>
                  <p className="text-3xl font-headline font-bold text-white tracking-tight">App Store</p>
                </div>
              </div>
              <Badge variant="secondary" className="absolute top-6 right-8 bg-white/5 text-primary/60 text-[8px] font-black tracking-widest px-2 py-0.5 border-white/5">
                COMING SOON
              </Badge>
            </div>

            {/* Google Play Card */}
            <div className="group relative w-full max-w-[440px] p-8 rounded-[2.5rem] bg-[#0A0A0A] border border-white/5 flex items-center justify-between hover:border-white/10 transition-all cursor-not-allowed">
              <div className="flex items-center gap-6">
                <svg className="size-12" viewBox="0 0 24 24">
                  <path fill="#00E676" d="M3 20.5v-17c0-.28.22-.5.5-.5.1 0 .21.03.3.09l14.63 8.45c.18.1.3.3.3.5s-.12.4-.3.5L3.8 20.91a.51.51 0 01-.3.09.5.5 0 01-.5-.5z" />
                  <path fill="#FFD600" d="M3.8 3.09L13.14 12l4.49-4.44-13.83-4.47z" />
                  <path fill="#FF3D00" d="M3.8 20.91L13.14 12 3.8 3.09v17.82z" />
                  <path fill="#2196F3" d="M3.8 20.91l13.83-4.47-4.49-4.44-9.34 8.91z" />
                </svg>
                <div className="text-left space-y-1">
                  <p className="text-sm font-medium text-white/60 uppercase tracking-widest text-[10px]">GET IT ON</p>
                  <p className="text-3xl font-headline font-bold text-white tracking-tight">Google Play</p>
                </div>
              </div>
              <Badge variant="secondary" className="absolute top-6 right-8 bg-white/5 text-primary/60 text-[8px] font-black tracking-widest px-2 py-0.5 border-white/5">
                COMING SOON
              </Badge>
            </div>
          </div>

          <div className="pt-12 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
            <ShieldCheck className="size-3 text-primary/40" />
            <p>
              <button onClick={openWaitlist} className="text-primary hover:underline transition-all">Join the waitlist</button> to be first in line when we launch
            </p>
            <ShieldCheck className="size-3 text-primary/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
