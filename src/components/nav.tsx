"use client";

import { useWaitlist } from "@/components/waitlist-context";
import { cn } from "@/lib/utils";
import { Menu, X, Shield, Cpu, Wallet } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Nav() {
  const { openWaitlist } = useWaitlist();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20",
      scrolled ? "bg-black/90 backdrop-blur-2xl border-b border-white/10" : "bg-transparent"
    )}>
      <div className="container px-4 mx-auto h-full flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="size-11 rounded-2xl bg-[#0F0F0F] border border-primary/20 flex items-center justify-center shadow-[0_0_20px_rgba(232,139,23,0.1)] group-hover:border-primary/50 transition-all duration-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
            <span className="text-[11px] font-black text-primary tracking-tighter relative z-10">IFM</span>
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-1.5">
               <span className="text-[7px] text-primary/60 uppercase tracking-[0.4em] font-black leading-none">System Online</span>
               <div className="size-1 rounded-full bg-green-500 animate-pulse" />
            </div>
            <span className="text-base font-bold tracking-tighter text-white leading-tight">INVINCIBLE FM</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-[10px] font-black uppercase tracking-[0.3em] transition-all relative group/link",
                isActive(link.href) ? "text-primary" : "text-white/40 hover:text-white"
              )}
            >
              {link.name}
              <span className={cn(
                "absolute -bottom-2 left-0 h-[2px] bg-primary transition-all duration-500",
                isActive(link.href) ? "w-full" : "w-0 group-hover/link:w-1/2"
              )} />
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/5 text-[9px] font-bold text-white/40 uppercase tracking-widest">
              <Cpu className="size-3 text-primary/60" />
              <span>Mainnet</span>
            </div>
            <button 
              onClick={openWaitlist}
              className="flex items-center gap-3 px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] bg-primary text-black rounded-xl hover:bg-primary/90 transition-all shadow-[0_0_40px_rgba(232,139,23,0.2)] group"
            >
              <Wallet className="size-3.5 group-hover:rotate-12 transition-transform" />
              Connect Wallet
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
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-[#0A0A0A] border-b border-white/10 p-8 animate-in slide-in-from-top duration-500 backdrop-blur-3xl">
          <div className="flex flex-col gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-xs font-black uppercase tracking-[0.3em]",
                  isActive(link.href) ? "text-primary" : "text-white/40"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col gap-4 pt-6 border-t border-white/5">
              <button 
                onClick={() => { openWaitlist(); setIsMobileMenuOpen(false); }}
                className="w-full py-5 text-[10px] font-black uppercase tracking-[0.2em] bg-primary text-black rounded-xl"
              >
                Access Genesis
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}