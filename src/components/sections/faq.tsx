"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";

const faqs = [
  {
    question: "What is IFM?",
    answer: "Invincible Football Manager (IFM) is a next-generation sports management ecosystem that combines deep tactical gameplay with digital ownership and a sustainable player-driven economy."
  },
  {
    question: "Is IFM football-first or crypto-first?",
    answer: "IFM is strictly football-first. All economic elements are designed to support and enhance the core management experience, ensuring that tactical skill and club development are the primary drivers of success."
  },
  {
    question: "What are Genesis tiers?",
    answer: "Genesis tiers are early-access levels (Academy, Professional, Elite, Invincible) that provide founding managers with specific ecosystem advantages, starting assets, and priority positioning."
  },
  {
    question: "What is the IFM token used for?",
    answer: "The IFM token is the utility engine of the ecosystem, used for player transfers, club facility upgrades, tournament entries, and marketplace transactions."
  },
  {
    question: "When does IFM launch?",
    answer: "We are currently in the Genesis phase. Follow our roadmap and join the waitlist to get early access to the AI Architect and upcoming Alpha testing rounds."
  }
];

export function FAQ() {
  return (
    <section className="py-24 relative">
      <div className="container px-4 mx-auto max-w-4xl">
        <Reveal className="text-center mb-16 space-y-6">
          <div className="flex items-center justify-center gap-3">
            <div className="h-[1px] w-6 bg-primary/40" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60">FAQ</span>
            <div className="h-[1px] w-6 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-white">Questions, answered.</h2>
          <p className="text-white/40 text-sm md:text-base font-medium">
            Everything you need to know about IFM, Genesis, and the ecosystem.
          </p>
        </Reveal>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-white/5 bg-[#0A0A0A]/60 backdrop-blur-sm rounded-2xl px-8 transition-all data-[state=open]:border-primary/20"
            >
              <AccordionTrigger className="hover:no-underline py-8 text-sm md:text-base font-bold text-white/90 text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-white/50 text-sm pb-8 leading-relaxed font-medium">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}