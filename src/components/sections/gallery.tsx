
import { GlassCard } from "@/components/ui/glass-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Trophy, Crown, Gem } from "lucide-react";
import Image from "next/image";

const Tiers = [
  {
    name: "Rookie",
    perk: "Access to Starter League",
    rarity: "Common",
    icon: ShieldCheck,
    color: "text-muted-foreground",
    imgId: "genesis-tier-1"
  },
  {
    name: "Pro",
    perk: "+10% Reward Multiplier",
    rarity: "Rare",
    icon: Trophy,
    color: "text-blue-400",
    imgId: "genesis-tier-2"
  },
  {
    name: "Elite",
    perk: "Exclusive Stadium Skins",
    rarity: "Legendary",
    icon: Crown,
    color: "text-primary",
    imgId: "genesis-tier-3"
  },
  {
    name: "Invincible",
    perk: "Governance Voting Rights",
    rarity: "Mythical",
    icon: Gem,
    color: "text-accent",
    imgId: "genesis-tier-1"
  }
];

export function GenesisGallery() {
  return (
    <section className="py-24">
      <div className="container px-4 mx-auto">
        <div className="mb-16">
          <Badge variant="outline" className="text-accent mb-4">LIMITED EDITION</Badge>
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4">GENESIS TIER <span className="text-accent">GALLERY</span></h2>
          <p className="text-muted-foreground max-w-2xl">Own a piece of history. Genesis tiers offer permanent perks, early access, and unique digital collectibles that scale with the game's growth.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Tiers.map((tier, idx) => {
            const img = PlaceHolderImages.find(p => p.id === tier.imgId);
            const Icon = tier.icon;
            
            return (
              <GlassCard key={idx} className="group relative overflow-hidden flex flex-col items-center text-center">
                <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden mb-6">
                  <Image 
                    src={img?.imageUrl || ""} 
                    alt={tier.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className={`size-5 ${tier.color}`} />
                      <span className="text-xs font-bold uppercase tracking-widest text-white/80">{tier.rarity}</span>
                    </div>
                    <h3 className="text-2xl font-headline font-bold text-white">{tier.name}</h3>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4">{tier.perk}</p>
                <div className="w-full h-px bg-white/5 mb-4" />
                <button className="text-sm font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-widest">View Collection</button>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
