
"use client";

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded bg-[#1A1A1A] border border-white/10 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">IFM</span>
            </div>
            <div className="flex flex-col -space-y-1">
              <h3 className="text-sm font-bold tracking-tight text-white uppercase">Invincible Football Manager</h3>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-medium">Official platform website</p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-4">
            {['Home', 'Game', 'Genesis', 'Token', 'About', 'Privacy', 'Terms'].map((link) => (
              <a 
                key={link} 
                href="#" 
                className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
          <p>© 2024 INVINCIBLE FOOTBALL MANAGER. ALL RIGHTS RESERVED.</p>
          <p className="text-white/10">Football-first. Always.</p>
        </div>
      </div>
    </footer>
  );
}
