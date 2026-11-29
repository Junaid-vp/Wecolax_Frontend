"use client";

import { useState, useRef } from "react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Play } from "lucide-react";
import { Logo } from "@/components/logo";
import { motion } from "framer-motion";

export function IntroVideo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showWatermark, setShowWatermark] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      if (videoRef.current.currentTime >= 28) {
        setShowWatermark(false);
      } else {
        setShowWatermark(true);
      }
    }
  };

  const handlePlay = () => {
    setIsPlaying(true);
    // Give the doors a split second to start opening before playing audio
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(e => console.log("Autoplay prevented:", e));
      }
    }, 400);
  };

  return (
    <section className="relative w-full max-w-2xl mx-auto px-5 py-6 z-20">
      <ScrollReveal variant="up" delay={300}>
        <div className="text-center mb-6">
          <h2 className="font-heading font-700 text-2xl sm:text-3xl tracking-tight text-foreground mb-2">
            Hear from our Founder
          </h2>
          <p className="text-sm text-muted-foreground">
            A quick 34-second intro to what we are building at WeColax.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="up" delay={400}>
        <div className="relative rounded-2xl md:rounded-[2rem] border border-border/50 bg-background/50 backdrop-blur-md shadow-2xl overflow-hidden group">
          
          {/* Subtle glow effect behind the mockup */}
          <div className="absolute inset-0 bg-glow-accent opacity-20 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none" />

          {/* Browser / Window Header */}
          <div className="h-12 border-b border-border/50 bg-muted/30 flex items-center px-4 gap-2 relative z-10 backdrop-blur-md">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center w-full max-w-[200px] h-6 bg-background/50 rounded text-[10px] text-muted-foreground font-medium border border-border/50 backdrop-blur-sm shadow-inner">
              wecolax.com
            </div>
          </div>

          {/* Video / Content Area */}
          <div className="relative aspect-video bg-muted/10 w-full flex items-center justify-center overflow-hidden z-10">
            
            {/* Split Logo Intro */}
            <div 
              className={`absolute inset-0 z-20 flex pointer-events-none transition-opacity duration-1000 ${
                isPlaying ? 'opacity-0 delay-500' : 'opacity-100'
              }`}
            >
              {/* Left Door */}
              <motion.div 
                initial={{ x: 0 }}
                animate={{ x: isPlaying ? "-100%" : 0 }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                className={`w-1/2 h-full bg-background relative overflow-hidden pointer-events-auto flex items-center justify-end ${isPlaying ? "cursor-default" : "cursor-pointer"}`}
                onClick={!isPlaying ? handlePlay : undefined}
              >
                {/* Logo & Text centered by translating exactly over the seam */}
                <div className="absolute right-0 translate-x-1/2 flex flex-col items-center justify-center pointer-events-none w-[320px] -mt-2">
                   <div className="w-14 h-14 md:w-16 md:h-16 mb-2 md:mb-3 relative">
                     <img src="/icon-square.png" alt="Icon" className="w-full h-full object-contain rounded-xl dark:hidden block" />
                     <img src="/icon-pwa.png" alt="Icon" className="w-full h-full object-contain rounded-xl hidden dark:block" />
                   </div>
                   <h3 className="font-heading font-800 text-base md:text-xl tracking-tight text-foreground whitespace-nowrap drop-shadow-md">
                     Create collaborate grow
                   </h3>
                </div>
              </motion.div>

              {/* Right Door */}
              <motion.div 
                initial={{ x: 0 }}
                animate={{ x: isPlaying ? "100%" : 0 }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                className={`w-1/2 h-full bg-background relative overflow-hidden pointer-events-auto flex items-center justify-start ${isPlaying ? "cursor-default" : "cursor-pointer"}`}
                onClick={!isPlaying ? handlePlay : undefined}
              >
                <div className="absolute left-0 -translate-x-1/2 flex flex-col items-center justify-center pointer-events-none w-[320px] -mt-2">
                   <div className="w-14 h-14 md:w-16 md:h-16 mb-2 md:mb-3 relative">
                     <img src="/icon-square.png" alt="Icon" className="w-full h-full object-contain rounded-xl dark:hidden block" />
                     <img src="/icon-pwa.png" alt="Icon" className="w-full h-full object-contain rounded-xl hidden dark:block" />
                   </div>
                   <h3 className="font-heading font-800 text-base md:text-xl tracking-tight text-foreground whitespace-nowrap drop-shadow-md">
                     Create collaborate grow
                   </h3>
                </div>
              </motion.div>
              
              {/* Play Button Indicator */}
              <motion.div 
                animate={{ opacity: isPlaying ? 0 : 1, scale: isPlaying ? 0.8 : 1 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none"
              >
                 <div className="flex items-center gap-1.5 text-muted-foreground text-[9px] md:text-[10px] font-bold uppercase tracking-widest bg-foreground/5 backdrop-blur-md px-2.5 py-1 md:px-3 md:py-1.5 rounded-full border border-border/50 shadow-sm">
                   <Play className="w-2.5 h-2.5 md:w-3 md:h-3 fill-current" /> Tap to Play
                 </div>
              </motion.div>
            </div>

            <video
              ref={videoRef}
              src="/videos/founder-intro.mp4"
              className="absolute inset-0 w-full h-full object-cover z-0 rounded-b-2xl md:rounded-b-[2rem]"
              controls={isPlaying}
              playsInline
              preload="none"
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => setIsPlaying(false)}
            />
            
            {/* Watermark Logo */}
            <div 
              className={`absolute top-4 right-4 z-10 pointer-events-none transition-opacity duration-1000 ${
                isPlaying && showWatermark ? 'opacity-90' : 'opacity-0'
              }`}
            >
              <img src="/icon.svg" alt="WeColax" className="w-5 h-5 md:w-7 md:h-7 drop-shadow-md rounded-md brightness-110" />
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
