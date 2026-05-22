
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Zap, Twitter, Disc as Discord, Github, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 border-t border-white/5">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <Zap className="size-8 text-primary fill-primary" />
              <span className="text-2xl font-headline font-bold tracking-tighter">INVINCIBLE FM</span>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              Redefining the sports management genre through AI-driven gameplay and a sustainable digital economy. Join the revolution.
            </p>
            <div className="flex items-center gap-4">
              <Twitter className="size-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Discord className="size-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Github className="size-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Instagram className="size-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline font-bold text-lg uppercase tracking-widest">Platform</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Hero Section</a></li>
              <li><a href="#architect" className="hover:text-primary transition-colors">AI Architect</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Dashboard</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Roadmap</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline font-bold text-lg uppercase tracking-widest">Stay Updated</h4>
            <p className="text-sm text-muted-foreground">Subscribe for gameplay leaks and early beta access.</p>
            <div className="flex gap-2">
              <Input placeholder="Email address" className="bg-white/5 border-white/10" />
              <Button size="icon" className="shrink-0 bg-primary"><Zap className="size-4" /></Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground uppercase tracking-widest">
          <p>© 2024 INVINCIBLE FM. All Rights Reserved.</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
