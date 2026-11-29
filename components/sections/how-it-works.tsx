"use client";

import { ScrollReveal } from "@/components/scroll-reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { SplitCardsAnimation } from "@/components/ui/split-cards";
import { ArrowRight, Eye, Check, Lock, ShieldCheck, BarChart3, CheckCircle2, Coins } from "lucide-react";
import Link from "next/link";
import React from "react";

const StatsVisual = () => (
  <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center">
    <div className="relative w-48 bg-[#f5f5f7] rounded-xl shadow-2xl p-4 transform scale-[0.8] group-hover:scale-[0.85] transition-transform duration-500">
      <div className="flex gap-1.5 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
      </div>
      <div className="flex items-end justify-between h-16 gap-1.5 mb-2">
        {[40, 60, 45, 80, 55, 100].map((h, i) => (
          <div key={i} className="w-full bg-blue-200 rounded-t-sm relative" style={{ height: `${h}%` }}>
             <div className="absolute bottom-0 w-full bg-blue-600 rounded-t-sm" style={{ height: i === 5 ? '100%' : '60%' }} />
          </div>
        ))}
      </div>
      <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg border-[3px] border-[#0a0a0a]">
        <BarChart3 className="w-5 h-5 text-white" />
      </div>
    </div>
  </div>
);

const PayoutsVisual = () => (
  <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center">
    <div className="relative w-48 bg-[#f5f5f7] rounded-xl shadow-2xl p-3 transform scale-[0.8] group-hover:scale-[0.85] transition-transform duration-500">
      <div className="space-y-2">
        {[
          { views: "10K Views", checked: true },
          { views: "50K Views", checked: false },
          { views: "100K Views", checked: false },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-white shadow-sm border border-gray-100">
            <div className="flex items-center gap-2">
              <Eye className="w-3.5 h-3.5 text-gray-600" />
              <span className="text-[11px] font-bold text-gray-800">{item.views}</span>
            </div>
            {item.checked ? (
              <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center">
                <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
              </div>
            ) : (
              <div className="w-4 h-4 rounded-full border-2 border-gray-200" />
            )}
          </div>
        ))}
      </div>
      <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg border-[3px] border-[#0a0a0a]">
        <Lock className="w-5 h-5 text-white" />
      </div>
    </div>
  </div>
);

const EscrowVisual = () => (
  <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center">
    <div className="relative w-44 h-28 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl shadow-2xl border border-gray-700 transform scale-[0.8] group-hover:scale-[0.85] transition-transform duration-500">
       <div className="absolute inset-1 border border-dashed border-gray-600 rounded-lg" />
       <div className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-8 bg-gray-800 border border-gray-700 rounded-l-md shadow-inner flex items-center pl-2">
         <div className="w-3 h-3 rounded-full bg-gray-900 shadow-sm" />
       </div>
       <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg border-[3px] border-[#0a0a0a]">
         <ShieldCheck className="w-5 h-5 text-white" />
       </div>
    </div>
  </div>
);

const InvoiceVisual = () => (
  <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center">
    <div className="relative w-48 bg-[#f5f5f7] rounded-xl shadow-2xl p-4 transform scale-[0.8] group-hover:scale-[0.85] transition-transform duration-500">
      <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-2">
        <div className="w-12 h-3 bg-gray-300 rounded-sm" />
        <div className="w-8 h-3 bg-blue-600 rounded-sm" />
      </div>
      <div className="space-y-3 mb-4">
        <div className="flex justify-between items-center">
          <div className="w-16 h-2 bg-gray-300 rounded-sm" />
          <div className="w-6 h-2 bg-gray-300 rounded-sm" />
        </div>
        <div className="flex justify-between items-center">
          <div className="w-20 h-2 bg-gray-300 rounded-sm" />
          <div className="w-6 h-2 bg-gray-300 rounded-sm" />
        </div>
      </div>
      <div className="flex justify-between items-center border-t border-gray-200 pt-2">
        <div className="w-10 h-2.5 bg-gray-400 rounded-sm" />
        <div className="w-10 h-2.5 bg-gray-800 rounded-sm" />
      </div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-15deg] border-2 border-green-500 text-green-500 text-[10px] font-bold px-2 py-0.5 rounded shadow-lg bg-[#f5f5f7]/90 backdrop-blur-sm">
        SECURED
      </div>
      
      <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg border-[3px] border-[#0a0a0a]">
        <Lock className="w-5 h-5 text-white" />
      </div>
    </div>
  </div>
);

const TargetVisual = () => (
  <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center">
    <div className="relative w-48 bg-[#f5f5f7] rounded-xl shadow-2xl p-3 transform scale-[0.8] group-hover:scale-[0.85] transition-transform duration-500">
      <div className="mb-3 flex items-center gap-2">
         <div className="w-4 h-4 bg-blue-100 rounded flex items-center justify-center">
           <svg className="w-2.5 h-2.5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
             <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
           </svg>
         </div>
         <span className="text-[11px] font-bold text-gray-800">Deliverables</span>
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-100 shadow-sm">
           <CheckCircle2 className="w-4 h-4 text-green-500" />
           <div className="w-16 h-2 bg-gray-800 rounded-sm" />
        </div>
        <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-100 shadow-sm">
           <CheckCircle2 className="w-4 h-4 text-green-500" />
           <div className="w-20 h-2 bg-gray-800 rounded-sm" />
        </div>
        <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-blue-200 shadow-sm relative overflow-hidden">
           <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500" />
           <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
           <div className="w-14 h-2 bg-gray-400 rounded-sm ml-1" />
        </div>
      </div>
      <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg border-[3px] border-[#0a0a0a]">
        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
    </div>
  </div>
);

const CoinsVisual = () => (
  <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center">
    <div className="relative transform scale-[0.8] group-hover:scale-[0.85] transition-transform duration-500 mt-8 w-48 bg-[#f5f5f7] rounded-xl shadow-2xl p-4 flex flex-col items-center">
      <span className="text-[10px] font-semibold text-gray-500 mb-1 uppercase tracking-wider">Escrow Balance</span>
      <span className="text-2xl font-black text-gray-900 mb-4 tracking-tight">$2,500</span>
      <div className="w-full space-y-2">
         <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2">
               <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                 <ArrowRight className="w-3 h-3 text-green-600" />
               </div>
               <div className="w-12 h-2 bg-gray-800 rounded-sm" />
            </div>
            <div className="w-8 h-2 bg-gray-400 rounded-sm" />
         </div>
         <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-100 shadow-sm opacity-50">
            <div className="flex items-center gap-2">
               <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center">
                 <div className="w-2 h-2 bg-gray-400 rounded-full" />
               </div>
               <div className="w-14 h-2 bg-gray-800 rounded-sm" />
            </div>
            <div className="w-6 h-2 bg-gray-400 rounded-sm" />
         </div>
      </div>
      <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg border-[3px] border-[#0a0a0a]">
        <Coins className="w-5 h-5 text-white" />
      </div>
    </div>
  </div>
);

const brandFeatures = [
  {
    visual: <StatsVisual />,
    accentColor: "bg-blue-600",
    title: "Verified Statistics",
    desc: "No more guessing if a creator's audience is real. We verify their stats directly so you know exactly what reach you're paying for."
  },
  {
    visual: <PayoutsVisual />,
    accentColor: "bg-blue-600",
    title: "Conditional Payouts",
    desc: "Set the rules. Want to pay only if the video hits 10k views? Or when a specific milestone is reached? You control the release conditions."
  },
  {
    visual: <EscrowVisual />,
    accentColor: "bg-blue-600",
    title: "Secure Escrow",
    desc: "Your budget is held securely. We only release funds to the creator once your conditions are met or the content is approved."
  }
];

const creatorFeatures = [
  {
    visual: <InvoiceVisual />,
    accentColor: "bg-blue-600",
    title: "No More Unpaid Invoices",
    desc: "Chasing clients for money is exhausting. On WeColax, the brand's budget is locked in escrow before you even start filming."
  },
  {
    visual: <TargetVisual />,
    accentColor: "bg-blue-600",
    title: "Clear Expectations",
    desc: "Brands set exact conditions for the payout (e.g. 10k views, or specific deliverables). Hit the goal, get paid instantly."
  },
  {
    visual: <CoinsVisual />,
    accentColor: "bg-blue-600",
    title: "Guaranteed Payouts",
    desc: "If you meet the conditions agreed upon in the gig, you are guaranteed to get your money. No excuses from the client."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-10 md:py-20 px-5 bg-muted/30 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* FOR BRANDS SECTION */}
        <div className="mb-20 md:mb-40">
          <div className="text-center mb-6 md:mb-12 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl h-[200px] bg-glow-accent opacity-20 pointer-events-none rounded-full blur-3xl" />
            
            <ScrollReveal variant="up">
              <h2 className="text-sm font-bold tracking-widest text-brand-accent uppercase mb-2 md:mb-4">For Brands</h2>
              <h3 className="font-heading font-700 text-3xl sm:text-4xl md:text-5xl tracking-tight mb-3 md:mb-6 text-foreground relative z-10">
                Stop guessing your ROI. <br className="hidden sm:block" /> Know what you&apos;re buying.
              </h3>
            </ScrollReveal>
            
            <ScrollReveal variant="up" delay={100}>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed relative z-10">
                Working with creators shouldn&apos;t feel like a gamble. WeColax gives you verified metrics, conditional payouts, and complete security.
              </p>
            </ScrollReveal>
          </div>

          <SplitCardsAnimation>
            {brandFeatures.map((feature, i) => (
              <SpotlightCard key={i}>
                <div className="mb-4 md:mb-6 rounded-xl overflow-hidden relative w-full aspect-video bg-[#0a0a0a]">
                  {feature.visual}
                </div>
                <div className={`w-8 h-1 mb-4 rounded-full ${feature.accentColor}`} />
                <h4 className="font-heading font-600 text-lg md:text-xl mb-2 md:mb-3 text-foreground">{feature.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </SpotlightCard>
            ))}
          </SplitCardsAnimation>
        </div>

        {/* FOR CREATORS SECTION */}
        <div>
          <div className="text-center mb-6 md:mb-12 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl h-[200px] bg-glow-accent opacity-20 pointer-events-none rounded-full blur-3xl" />
            
            <ScrollReveal variant="up">
              <h2 className="text-sm font-bold tracking-widest text-brand-accent uppercase mb-2 md:mb-4">For Creators</h2>
              <h3 className="font-heading font-700 text-3xl sm:text-4xl md:text-5xl tracking-tight mb-3 md:mb-6 text-foreground relative z-10">
                Create the content. <br className="hidden sm:block" /> We secure the bag.
              </h3>
            </ScrollReveal>
            
            <ScrollReveal variant="up" delay={100}>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed relative z-10">
                You do what you love, we handle the business. Never worry about an unpaid invoice or a ghosting client again.
              </p>
            </ScrollReveal>
          </div>

          <SplitCardsAnimation>
            {creatorFeatures.map((feature, i) => (
              <SpotlightCard key={i}>
                <div className="mb-4 md:mb-6 rounded-xl overflow-hidden relative w-full aspect-video bg-[#0a0a0a]">
                  {feature.visual}
                </div>
                <div className={`w-8 h-1 mb-4 rounded-full ${feature.accentColor}`} />
                <h4 className="font-heading font-600 text-lg md:text-xl mb-2 md:mb-3 text-foreground">{feature.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </SpotlightCard>
            ))}
          </SplitCardsAnimation>
        </div>

      </div>
    </section>
  );
}
