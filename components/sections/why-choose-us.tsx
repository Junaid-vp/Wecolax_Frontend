"use client";

import { ScrollReveal } from "@/components/scroll-reveal";
import { 
  Users, Shield, Zap, MessageSquare, BarChart3, 
  Search, Filter, Star, Lock, CheckCircle2, 
  Download, Send, Clock, FileVideo, Check
} from "lucide-react";

export function WhyChooseUs() {
  return (
    <section className="py-12 md:py-16 px-5 flex flex-col justify-center min-h-[90vh] bg-background">
      <div className="max-w-5xl mx-auto w-full">
        <ScrollReveal variant="up">
          <h2 className="font-heading font-700 text-3xl sm:text-4xl tracking-tight text-center mb-10 text-foreground">
            Why Choose Us?
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5">
          
          {/* ========================================= */}
          {/* Box 1: Find the Right Creator (Col span 3) */}
          {/* ========================================= */}
          <ScrollReveal variant="up" delay={100} className="md:col-span-6 lg:col-span-3">
            <div className="h-full p-6 rounded-[1.5rem] border border-border bg-card hover:border-foreground/20 hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col sm:flex-row gap-5 items-center">
              
              {/* UI Mockup */}
              <div className="w-full sm:w-[55%] bg-background border border-border/50 rounded-xl p-3.5 shadow-sm relative shrink-0">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex-1 flex items-center gap-1.5 bg-muted/50 rounded-md px-2.5 py-1.5 border border-border/50">
                    <Search className="w-3 h-3 text-muted-foreground" />
                    <span className="text-[9px] text-muted-foreground">Search creators...</span>
                  </div>
                  <div className="bg-muted/50 p-1.5 rounded-md border border-border/50">
                    <Filter className="w-3 h-3 text-muted-foreground" />
                  </div>
                </div>
                <div className="flex flex-col gap-2.5">
                  {[
                    { name: "Riya Sharma", role: "Lifestyle Creator", rating: "4.8", color: "bg-pink-500/20 text-pink-600 dark:text-pink-400" },
                    { name: "Arjun Verma", role: "Tech Reviewer", rating: "4.7", color: "bg-blue-500/20 text-blue-600 dark:text-blue-400" },
                    { name: "Sneha Iyer", role: "Fashion Creator", rating: "4.9", color: "bg-purple-500/20 text-purple-600 dark:text-purple-400" },
                  ].map((creator, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-bold ${creator.color}`}>
                          {creator.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-foreground leading-none mb-0.5">{creator.name}</p>
                          <p className="text-[8px] text-muted-foreground leading-none">{creator.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        <Star className="w-2 h-2 fill-yellow-400 text-yellow-400" />
                        <span className="text-[9px] font-bold">{creator.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Text */}
              <div className="w-full sm:w-[45%] flex flex-col justify-center">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Users className="w-5 h-5 text-foreground" />
                </div>
                <h3 className="font-heading font-700 text-xl mb-2 text-foreground">Find the Right Creator</h3>
                <p className="text-muted-foreground leading-relaxed text-xs">
                  Match with creators based on your needs, budget and location.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* ========================================= */}
          {/* Box 2: Secure Payments (Col span 3)        */}
          {/* ========================================= */}
          <ScrollReveal variant="up" delay={200} className="md:col-span-6 lg:col-span-3">
            <div className="h-full p-6 rounded-[1.5rem] border border-border bg-card hover:border-foreground/20 hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col sm:flex-row gap-5 items-center">
              
              {/* UI Mockup */}
              <div className="w-full sm:w-[55%] bg-background border border-border/50 rounded-xl p-4 shadow-sm shrink-0">
                <p className="text-[9px] text-muted-foreground mb-1">Project Budget</p>
                <p className="font-heading font-800 text-2xl mb-4">₹2,500</p>
                
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-2.5 flex items-center gap-2 mb-4">
                  <Lock className="w-3.5 h-3.5 text-green-600 dark:text-green-500 shrink-0" />
                  <div>
                    <p className="text-[10px] font-bold text-green-700 dark:text-green-400 leading-tight">Funds are held securely</p>
                    <p className="text-[9px] text-green-600/80 dark:text-green-500/80">in escrow</p>
                  </div>
                </div>

                <div className="flex items-center justify-between relative px-1">
                  <div className="absolute left-3 right-3 top-[7px] h-[2px] bg-muted-foreground/20 -z-10" />
                  <div className="flex flex-col items-center gap-1 bg-background px-1">
                    <div className="w-3.5 h-3.5 rounded-full bg-green-500 flex items-center justify-center">
                      <Check className="w-2 h-2 text-white" />
                    </div>
                    <span className="text-[7px] font-bold">Funded</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 bg-background px-1">
                    <div className="w-3.5 h-3.5 rounded-full bg-muted-foreground/30 flex items-center justify-center">
                      <Clock className="w-2 h-2 text-background dark:text-foreground" />
                    </div>
                    <span className="text-[7px] font-bold text-muted-foreground">In Progress</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 bg-background px-1">
                    <div className="w-3.5 h-3.5 rounded-full border border-muted-foreground/20 bg-background" />
                    <span className="text-[7px] font-bold text-muted-foreground">Completed</span>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="w-full sm:w-[45%] flex flex-col justify-center">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Shield className="w-5 h-5 text-foreground" />
                </div>
                <h3 className="font-heading font-700 text-xl mb-2 text-foreground">Secure Payments</h3>
                <p className="text-muted-foreground leading-relaxed text-xs">
                  Your payment is held safely until the project is completed.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* ========================================= */}
          {/* Box 3: Fast Payouts (Col span 2)           */}
          {/* ========================================= */}
          <ScrollReveal variant="up" delay={300} className="md:col-span-2">
            <div className="h-full p-6 rounded-[1.5rem] border border-border bg-card hover:border-foreground/20 hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col gap-4">
              
              {/* UI Mockup */}
              <div className="w-full bg-background border border-border/50 rounded-xl p-4 shadow-sm flex flex-col items-center text-center">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mb-2">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <p className="text-[10px] font-bold mb-1">Payment Released!</p>
                <p className="text-[8px] text-muted-foreground mb-3">₹2,500 paid to creator</p>
                
                <div className="flex items-center gap-1.5 w-full justify-center pt-2.5 border-t border-border/50">
                  <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center text-[7px] font-bold">
                    AV
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-2 h-2 fill-yellow-400 text-yellow-400" />)}
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="mt-auto">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center mb-3">
                  <Zap className="w-4 h-4 text-foreground" />
                </div>
                <h3 className="font-heading font-700 text-lg mb-1.5 text-foreground">Fast Payouts</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Creators receive their payment quickly after approval.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* ========================================= */}
          {/* Box 4: Everything in One Place (Col 2)     */}
          {/* ========================================= */}
          <ScrollReveal variant="up" delay={400} className="md:col-span-2">
            <div className="h-full p-6 rounded-[1.5rem] border border-border bg-card hover:border-foreground/20 hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col gap-4">
              
              {/* UI Mockup */}
              <div className="w-full bg-background border border-border/50 rounded-xl shadow-sm flex overflow-hidden h-[150px]">
                {/* Sidebar */}
                <div className="w-[30%] border-r border-border/50 p-1.5 flex flex-col gap-1.5 bg-muted/20">
                  <div className="flex items-center gap-1 text-primary font-medium text-[7px]"><MessageSquare className="w-2 h-2 shrink-0" /> <span className="hidden sm:inline">Chat</span></div>
                  <div className="flex items-center gap-1 text-muted-foreground text-[7px]"><FileVideo className="w-2 h-2 shrink-0" /> <span className="hidden sm:inline">Brief</span></div>
                  <div className="flex items-center gap-1 text-muted-foreground text-[7px]"><Download className="w-2 h-2 shrink-0" /> <span className="hidden sm:inline">Files</span></div>
                  <div className="flex items-center gap-1 text-muted-foreground text-[7px]"><CheckCircle2 className="w-2 h-2 shrink-0" /> <span className="hidden sm:inline">Delivery</span></div>
                </div>
                {/* Main Chat Area */}
                <div className="w-[70%] flex flex-col h-full bg-background">
                  <div className="p-2 flex-1 flex flex-col gap-1.5 overflow-hidden text-[7px]">
                    <div className="flex flex-col items-start">
                      <span className="text-[5px] text-muted-foreground mb-0.5">Brand</span>
                      <div className="bg-muted px-1.5 py-1 rounded-md rounded-tl-none text-foreground max-w-[90%]">
                        Hey! Please find the brief
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end">
                      <span className="text-[5px] text-muted-foreground mb-0.5">Creator</span>
                      <div className="bg-primary text-primary-foreground px-1.5 py-1 rounded-md rounded-tr-none max-w-[90%]">
                        Got it! Working on it
                      </div>
                    </div>

                    <div className="flex flex-col items-end mt-0.5">
                      <div className="border border-border/50 rounded-md p-1 flex items-center gap-1 w-[85px] bg-card shadow-sm">
                        <div className="bg-muted p-0.5 rounded"><FileVideo className="w-2 h-2 text-muted-foreground" /></div>
                        <div className="flex-1 overflow-hidden">
                          <p className="text-[6px] font-bold truncate leading-tight">Final_Video.mp4</p>
                          <p className="text-[5px] text-muted-foreground leading-tight">32.4 MB</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Chat Input */}
                  <div className="p-1.5 border-t border-border/50 bg-muted/10">
                    <div className="bg-background border border-border/50 rounded-full px-1.5 py-0.5 flex items-center justify-between">
                      <span className="text-[6px] text-muted-foreground">Type...</span>
                      <Send className="w-2 h-2 text-muted-foreground" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="mt-auto">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center mb-3">
                  <MessageSquare className="w-4 h-4 text-foreground" />
                </div>
                <h3 className="font-heading font-700 text-lg mb-1.5 text-foreground">Everything in One Place</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Chat, briefs, files, delivery and project updates in one place.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* ========================================= */}
          {/* Box 5: Build Your Reputation (Col 2)       */}
          {/* ========================================= */}
          <ScrollReveal variant="up" delay={500} className="md:col-span-2">
            <div className="h-full p-6 rounded-[1.5rem] border border-border bg-card hover:border-foreground/20 hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col gap-4">
              
              {/* UI Mockup */}
              <div className="w-full bg-background border border-border/50 rounded-xl p-4 shadow-sm flex flex-col h-[150px]">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-heading font-800 text-xl">4.8</h4>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />)}
                  </div>
                </div>
                <p className="text-[8px] text-muted-foreground mb-3">(128 reviews)</p>
                
                {/* Bar chart */}
                <div className="flex items-end gap-1 h-10 mb-2">
                  {[40, 30, 50, 45, 70, 85, 100].map((h, i) => (
                    <div key={i} className={`flex-1 rounded-t-sm ${i === 6 ? 'bg-primary' : 'bg-muted'}`} style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="flex justify-between items-center pt-1.5 border-t border-border/50">
                  <div className="flex flex-col">
                    <p className="text-[7px] text-muted-foreground">Completed</p>
                    <p className="text-[9px] font-bold">128</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <p className="text-[7px] text-muted-foreground">Growth</p>
                    <p className="text-[9px] font-bold text-green-500">+32%</p>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="mt-auto">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center mb-3">
                  <BarChart3 className="w-4 h-4 text-foreground" />
                </div>
                <h3 className="font-heading font-700 text-lg mb-1.5 text-foreground">Build Your Reputation</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Reviews and completed projects help creators grow and businesses find trusted talent.
                </p>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
