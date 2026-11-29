"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function SplitCardsAnimation({ children }: { children: React.ReactNode[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [isDesktop, setIsDesktop] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const checkSize = () => setIsDesktop(window.innerWidth >= 768);
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  if (!Array.isArray(children) || children.length !== 3) {
    return <div className="grid md:grid-cols-3 gap-6">{children}</div>;
  }

  const [leftCard, centerCard, rightCard] = children;

  if (!isDesktop) {
    return (
      <div ref={containerRef} className="flex flex-col items-center w-full">
        <div className="w-full relative px-2">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              className="w-full"
            >
              {children[currentIndex]}
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Navigation Controls */}
        <div className="flex items-center gap-6 mt-4 md:mt-8">
          <button 
             onClick={() => setCurrentIndex(prev => prev === 0 ? children.length - 1 : prev - 1)}
             className="p-2 md:p-3 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
             aria-label="Previous card"
          >
             <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex gap-2">
             {children.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all ${i === currentIndex ? 'bg-blue-600 w-6' : 'bg-border w-2'}`} 
                  aria-label={`Go to slide ${i + 1}`}
                />
             ))}
          </div>

          <button 
             onClick={() => setCurrentIndex(prev => prev === children.length - 1 ? 0 : prev + 1)}
             className="p-2 md:p-3 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
             aria-label="Next card"
          >
             <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="grid md:grid-cols-3 gap-6 relative">
      {/* Left Card: Splitting from center to left */}
      <motion.div
        initial={{ x: "calc(100% + 1.5rem)", opacity: 0, scale: 0.9 }}
        animate={isInView ? { x: 0, opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, delay: 0.3, type: "spring", bounce: 0.25 }}
        className="relative z-0"
      >
        {leftCard}
      </motion.div>

      {/* Center Card: Anchoring the split */}
      <motion.div
        initial={{ y: 30, opacity: 0, scale: 0.95 }}
        animate={isInView ? { y: 0, opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
        className="relative z-10"
      >
        {centerCard}
      </motion.div>

      {/* Right Card: Splitting from center to right */}
      <motion.div
        initial={{ x: "calc(-100% - 1.5rem)", opacity: 0, scale: 0.9 }}
        animate={isInView ? { x: 0, opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, delay: 0.3, type: "spring", bounce: 0.25 }}
        className="relative z-0"
      >
        {rightCard}
      </motion.div>
    </div>
  );
}
