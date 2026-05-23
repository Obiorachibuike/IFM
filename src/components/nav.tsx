"use client";

import { useWaitlist } from "@/components/waitlist-context";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Nav() {
  const { openWaitlist } = useWaitlist();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Genesis", href: "/genesis" },
    { name: "Game", href: "/game" },
    { name: "Token", href: "/#economy" },
    { name: "About", href: "/about" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href === "/about" && pathname === "/about") return true;
    if (href === "/genesis" && pathname === "/genesis") return true;
    if (href === "/game" && pathname === "/game") return true;
    return false;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5 h-20">
      <div className="container px-4 mx-auto h-full flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="size-10 rounded-xl bg-[#1A1A1A] border border-primary/20 flex items-center justify-center shadow-lg group-hover:border-primary/50 transition-all duration-500">
            <span className="text-xs font-black text-primary tracking-tight">IFM</span>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-[8px] text-white/40 uppercase tracking-[0.3em] font-black leading-none mb-1 group-hover:text-primary/60 transition-colors">Official</span>
            <span className="text-sm font-bold tracking-tight text-white leading-none group-hover:text-white/90">Invincible FM</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-[11px] font-bold uppercase tracking-[0.2em] transition-colors relative",
                isActive(link.href) ? "text-primary" : "text-white/60 hover:text-white"
              )}
            >
              {link.name}
              {isActive(link.href) && (
                <span className="absolute -bottom-1 left-0 w-full h-px bg-primary" />
              )}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-3">
            <Link 
              href="/genesis"
              className="px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all text-white"
            >
              Genesis
            </Link>
            <button 
              onClick={openWaitlist}
              className="px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] bg-primary text-black rounded-full hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(232,139,23,0.3)]"
            >
              Join Waitlist
            </button>
          </div>
          
          {/* Mobile Menu Trigger */}
          <button 
            className="lg:hidden p-2 text-white/60 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-[#0A0A0A] border-b border-white/10 p-6 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-xs font-bold uppercase tracking-[0.2em]",
                  isActive(link.href) ? "text-primary" : "text-white/60"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
              <Link 
                href="/genesis"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-4 text-center text-[10px] font-black uppercase tracking-[0.2em] bg-white/5 border border-white/10 rounded-xl text-white"
              >
                Genesis
              </Link>
              <button 
                onClick={() => { openWaitlist(); setIsMobileMenuOpen(false); }}
                className="w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] bg-primary text-black rounded-xl"
              >
                Join Waitlist
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
