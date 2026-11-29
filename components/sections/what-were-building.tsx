/* eslint-disable react-hooks/static-components */
"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { 
  Building2, UserCircle2, Star, User, Sparkles, CheckCircle2, 
  Briefcase, Wallet, BarChart3
} from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export function WhatWereBuilding() {
  const [activeTab, setActiveTab] = useState<'brands' | 'creators'>('brands');

  const BrandCard = () => (
    <div className="h-full p-3 sm:p-5 rounded-2xl bg-card border border-border flex flex-col">
      <div className="flex items-center gap-2.5 mb-3">
        <div className="w-8 h-8 rounded-full border border-border bg-blue-500/10 flex items-center justify-center">
          <Building2 className="w-4 h-4 text-blue-400" />
        </div>
        <h3 className="font-heading font-700 text-lg text-foreground">For Brands</h3>
      </div>
      <p className="text-muted-foreground leading-relaxed text-xs font-medium mb-3 sm:mb-5">
        Stop scrolling through Instagram trying to find someone who can shoot your product. Tell us what you need, and we instantly match you with <span className="text-blue-400 font-bold">vetted</span> creators who are ready to work.
      </p>

      {/* BRAND UI MOCKUP */}
      <div className="relative bg-[#0A0A0A] border border-border/50 rounded-xl p-2 sm:p-2.5 shadow-xl mb-3 sm:mb-5 overflow-hidden flex flex-col sm:flex-row gap-1.5 sm:gap-2 h-auto sm:h-[235px]">
        {/* Left: Matching Creators List */}
        <div className="w-full sm:w-[45%] flex flex-col h-[110px] sm:h-auto">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[10px] font-bold text-white">Matching Creators</p>
            <span className="text-[7px] font-bold bg-blue-500/20 text-blue-400 px-1 py-0.5 rounded text-nowrap">12 matched</span>
          </div>
          <div className="flex flex-col gap-1 overflow-y-auto pr-1 pb-1 flex-1 hide-scrollbar">
            {[
              { name: "Riya Sharma", role: "Lifestyle Creator", rating: "4.8", color: "bg-pink-500/20 text-pink-500", selected: true },
              { name: "Arjun Verma", role: "Tech Reviewer", rating: "4.7", color: "bg-blue-500/20 text-blue-500", selected: false },
              { name: "Sneha Iyer", role: "Fashion Creator", rating: "4.9", color: "bg-purple-500/20 text-purple-500", selected: false },
              { name: "Karan Mehta", role: "UGC Creator", rating: "4.6", color: "bg-green-500/20 text-green-500", selected: false },
            ].map((creator, i) => (
              <div key={i} className={`flex items-center justify-between p-1 rounded-lg transition-colors cursor-pointer ${creator.selected ? 'bg-muted/50 border border-border/50' : 'hover:bg-muted/30 border border-transparent'}`}>
                <div className="flex items-center gap-1">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[7px] font-bold shrink-0 ${creator.color}`}>
                    {creator.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-white leading-none mb-0.5">{creator.name}</p>
                    <p className="text-[7px] font-medium text-muted-foreground leading-none">{creator.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  <Star className="w-2 h-2 fill-blue-500 text-blue-500" />
                  <span className="text-[8px] font-bold text-white">{creator.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Right: Riya Sharma Profile Pop-out */}
        <div className="w-full sm:w-[55%] bg-[#111111] border border-border/50 rounded-lg flex flex-col overflow-hidden h-full">
          <div className="h-[65px] bg-muted relative w-full overflow-hidden shrink-0">
            <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" alt="Riya Sharma" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover object-[center_30%] opacity-80" />
          </div>
          <div className="p-2 flex flex-col flex-1">
            <div className="flex justify-between items-start mb-1.5">
              <div>
                <p className="text-[10px] font-bold text-white mb-0.5">Riya Sharma</p>
                <div className="inline-flex items-center bg-blue-600 text-white text-[6px] font-bold px-1 py-0.5 rounded-sm">Vetted Creator</div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-1 mb-1.5 shrink-0">
              <div><p className="text-[9px] font-bold text-white">128K</p><p className="text-[6px] font-medium text-muted-foreground">Followers</p></div>
              <div><p className="text-[9px] font-bold text-white">8.7%</p><p className="text-[6px] font-medium text-muted-foreground">Engagement</p></div>
              <div><p className="text-[9px] font-bold text-white">98%</p><p className="text-[6px] font-medium text-muted-foreground">Response Rate</p></div>
            </div>

            <p className="text-[7px] font-bold text-muted-foreground mb-1">Top Categories</p>
            <div className="flex gap-1 mb-1.5 shrink-0">
              <span className="bg-[#1A1A1A] text-white text-[7px] font-medium px-1 py-0.5 rounded border border-border/50">Lifestyle</span>
              <span className="bg-[#1A1A1A] text-white text-[7px] font-medium px-1 py-0.5 rounded border border-border/50">Beauty</span>
              <span className="bg-[#1A1A1A] text-white text-[7px] font-medium px-1 py-0.5 rounded border border-border/50">UGC</span>
            </div>

            <div className="mt-auto">
              <div className="flex justify-between items-center mb-1">
                <p className="text-[7px] font-medium text-muted-foreground">Starting Rate</p>
                <p className="text-[9px] font-bold text-white">₹15,000</p>
              </div>
              <div className="flex gap-1">
                <button className="flex-1 bg-transparent border border-border text-white text-[7px] font-bold py-1 rounded-sm hover:bg-muted/50 transition-colors">View Profile</button>
                <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-[7px] font-bold py-1 rounded-sm transition-colors">Invite</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BRAND BENEFITS LIST */}
      <div className="flex flex-col gap-2 mt-auto">
        <div className="flex gap-2.5">
          <div className="w-7 h-7 rounded bg-blue-500/10 flex items-center justify-center shrink-0">
            <User className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div>
            <h4 className="font-heading font-700 text-[12px] text-foreground mb-0.5">Describe your project</h4>
            <p className="text-[10px] font-medium text-muted-foreground">Share your requirements, budget and timeline.</p>
          </div>
        </div>
        <div className="flex gap-2.5">
          <div className="w-7 h-7 rounded bg-blue-500/10 flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div>
            <h4 className="font-heading font-700 text-[12px] text-foreground mb-0.5">Get matched instantly</h4>
            <p className="text-[10px] font-medium text-muted-foreground">We match you with vetted creators ready to work.</p>
          </div>
        </div>
        <div className="flex gap-2.5">
          <div className="w-7 h-7 rounded bg-blue-500/10 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div>
            <h4 className="font-heading font-700 text-[12px] text-foreground mb-0.5">Start with confidence</h4>
            <p className="text-[10px] font-medium text-muted-foreground">Review profiles, metrics and past work. Then invite.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const CreatorCard = () => (
    <div className="h-full p-3 sm:p-5 rounded-2xl bg-card border border-border flex flex-col">
      <div className="flex items-center gap-2.5 mb-3">
        <div className="w-8 h-8 rounded-full border border-border bg-blue-500/10 flex items-center justify-center">
          <UserCircle2 className="w-4 h-4 text-blue-400" />
        </div>
        <h3 className="font-heading font-700 text-lg text-foreground">For Creators</h3>
      </div>
      <p className="text-muted-foreground leading-relaxed text-xs font-medium mb-3 sm:mb-5">
        Stop pitching into the void and waiting on cold emails. We bring you <span className="text-blue-400 font-bold">real, paid opportunities</span> from brands actively looking to hire you for your specific style.
      </p>

      {/* CREATOR UI MOCKUP */}
      <div className="relative bg-[#0A0A0A] border border-border/50 rounded-xl p-2 sm:p-2.5 shadow-xl mb-3 sm:mb-5 overflow-hidden flex flex-col sm:flex-row gap-1.5 sm:gap-2 h-auto sm:h-[235px]">
        {/* Left: Opportunities List */}
        <div className="w-full sm:w-[50%] flex flex-col h-[110px] sm:h-auto">
          <p className="text-[10px] font-bold text-white mb-1.5">Opportunities</p>
          <div className="flex gap-1 mb-1.5">
            <span className="text-[6px] font-bold bg-muted/50 border border-border/50 text-white px-1 py-0.5 rounded">All</span>
            <span className="text-[6px] font-medium text-muted-foreground px-1 py-0.5">Open</span>
            <span className="text-[6px] font-medium text-muted-foreground px-1 py-0.5">Invites</span>
            <span className="text-[6px] font-medium text-muted-foreground px-1 py-0.5">In Progress</span>
          </div>
          <div className="flex flex-col gap-1.5 overflow-y-auto pr-1 pb-1 flex-1 hide-scrollbar">
            {[
              { title: "Product Shoot for Skincare Brand", cat: "Lifestyle", time: "3 days ago", price: "₹25,000", tag: "Open", img: "bg-emerald-500/20", selected: true },
              { title: "Tech Unboxing Video (YouTube + Reels)", cat: "Tech", time: "5 days ago", price: "₹18,000", tag: "Invite", img: "bg-blue-500/20", selected: false },
              { title: "UGC for Fitness App", cat: "Health & Fitness", time: "1 week ago", price: "₹12,000", tag: "Open", img: "bg-orange-500/20", selected: false },
            ].map((opp, i) => (
              <div key={i} className={`p-1.5 rounded-lg transition-colors cursor-pointer flex gap-1.5 ${opp.selected ? 'bg-muted/50 border border-border/50' : 'hover:bg-muted/30 border border-transparent'}`}>
                <div className={`w-5 h-5 rounded-md shrink-0 ${opp.img}`} />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[8px] font-bold text-white leading-tight mb-0.5 line-clamp-2">{opp.title}</p>
                    <p className="text-[6px] font-medium text-muted-foreground">{opp.cat} • {opp.time}</p>
                  </div>
                  <div className="flex justify-between items-center mt-0.5">
                    <span className="text-[8px] font-bold text-blue-400">{opp.price}</span>
                    <span className="text-[6px] font-medium px-1 py-0.5 rounded border border-border/50 text-muted-foreground">{opp.tag}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Right: Project Details Pop-out */}
        <div className="w-full sm:w-[50%] bg-[#111111] border border-border/50 rounded-lg flex flex-col overflow-hidden h-full p-2">
          <p className="text-[8px] font-bold text-white mb-1.5">Project Details</p>
          
          <h4 className="text-[10px] font-bold text-white leading-tight mb-3">Product Shoot for<br/>Skincare Brand</h4>

          <div className="grid grid-cols-3 gap-1 mb-3">
            <div>
              <p className="text-[6px] font-medium text-muted-foreground mb-0.5">💰 Budget</p>
              <p className="text-[8px] font-bold text-blue-400">₹25,000</p>
            </div>
            <div>
              <p className="text-[6px] font-medium text-muted-foreground mb-0.5">📅 Deadline</p>
              <p className="text-[8px] font-bold text-white">7 Aug 2025</p>
            </div>
            <div>
              <p className="text-[6px] font-medium text-muted-foreground mb-0.5">🎥 Content</p>
              <p className="text-[8px] font-bold text-white">3 Reels</p>
            </div>
          </div>

          <div className="mb-2">
            <p className="text-[7px] font-bold text-muted-foreground mb-1">About the brand</p>
            <p className="text-[7px] font-medium text-white/80 leading-relaxed">
              Looking for a creator who can showcase our new skincare range in a natural and aesthetic way.
            </p>
          </div>

          <div className="mt-auto pt-1">
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white text-[8px] font-bold py-1.5 rounded-sm transition-colors">
              View Details
            </button>
          </div>
        </div>
      </div>

      {/* CREATOR BENEFITS LIST */}
      <div className="flex flex-col gap-2 mt-auto">
        <div className="flex gap-2.5">
          <div className="w-7 h-7 rounded-md bg-blue-500/10 flex items-center justify-center shrink-0">
            <Briefcase className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div>
            <h4 className="font-heading font-700 text-[12px] text-foreground mb-0.5">Opportunities that fit you</h4>
            <p className="text-[10px] font-medium text-muted-foreground">Get projects that match your niche and style.</p>
          </div>
        </div>
        <div className="flex gap-2.5">
          <div className="w-7 h-7 rounded-md bg-blue-500/10 flex items-center justify-center shrink-0">
            <Wallet className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div>
            <h4 className="font-heading font-700 text-[12px] text-foreground mb-0.5">Secure & timely payments</h4>
            <p className="text-[10px] font-medium text-muted-foreground">Your payment is held securely and released on approval.</p>
          </div>
        </div>
        <div className="flex gap-2.5">
          <div className="w-7 h-7 rounded-md bg-blue-500/10 flex items-center justify-center shrink-0">
            <BarChart3 className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div>
            <h4 className="font-heading font-700 text-[12px] text-foreground mb-0.5">Build your profile</h4>
            <p className="text-[10px] font-medium text-muted-foreground">Grow with reviews, ratings and completed projects.</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="mission" className="py-6 md:py-14 px-4 relative bg-background">
      <div className="absolute inset-0 bg-glow-accent opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <ScrollReveal variant="up">
          <h2 className="font-heading font-700 text-lg sm:text-2xl md:text-3xl tracking-tight mb-4 sm:mb-8 text-foreground">
            Skip the endless DMs. <br className="hidden sm:block" /> Just get to work.
          </h2>
        </ScrollReveal>

        {/* MOBILE TOGGLE (Only visible on small screens) */}
        <div className="flex lg:hidden justify-center mb-4 relative z-20">
          <div className="bg-[#111111] p-1 rounded-full flex gap-1 border border-border/50 shadow-xl">
            <button 
              onClick={() => setActiveTab('brands')} 
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 ${activeTab === 'brands' ? 'bg-blue-600 text-white shadow-md' : 'text-muted-foreground hover:text-white'}`}
            >
              For Brands
            </button>
            <button 
              onClick={() => setActiveTab('creators')} 
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 ${activeTab === 'creators' ? 'bg-blue-600 text-white shadow-md' : 'text-muted-foreground hover:text-white'}`}
            >
              For Creators
            </button>
          </div>
        </div>

        {/* DESKTOP LAYOUT (Side by Side) */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-4 text-left">
          <ScrollReveal variant="up" delay={100} className="h-full">
            <BrandCard />
          </ScrollReveal>
          <ScrollReveal variant="up" delay={200} className="h-full">
            <CreatorCard />
          </ScrollReveal>
        </div>

        {/* MOBILE LAYOUT (Flipping Cards) */}
        <div className="block lg:hidden text-left relative" style={{ perspective: 1200 }}>
          <AnimatePresence mode="wait">
            {activeTab === 'brands' ? (
              <motion.div
                key="brands"
                initial={{ rotateY: 90, opacity: 0, scale: 0.95 }}
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                exit={{ rotateY: -90, opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <BrandCard />
              </motion.div>
            ) : (
              <motion.div
                key="creators"
                initial={{ rotateY: -90, opacity: 0, scale: 0.95 }}
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                exit={{ rotateY: 90, opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <CreatorCard />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
