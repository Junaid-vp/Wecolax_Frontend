"use client";

import { ScrollReveal } from "@/components/scroll-reveal";
import { Button } from "@/components/ui/button";
import { useCommunityStatsQuery } from "@/hooks/use-registration";

export function EarlyCommunity({ creatorCount = 0, businessCount = 0 }: { creatorCount?: number; businessCount?: number }) {
  const { data } = useCommunityStatsQuery({ creatorCount, businessCount });
  const liveCreatorCount = data.creatorCount;
  const liveBusinessCount = data.businessCount;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 px-5 bg-muted/30">
      <div className="max-w-3xl mx-auto text-center">
        <ScrollReveal variant="up">
          <h2 className="font-heading font-700 text-3xl sm:text-4xl tracking-tight mb-6">
            We&apos;re building our first community.
          </h2>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={100}>
          <p className="text-lg text-muted-foreground mb-12 max-w-xl mx-auto">
            We&apos;re not building this for creators and businesses without them.
            We&apos;re building it <span className="font-semibold text-foreground">with</span> them.
          </p>
        </ScrollReveal>

        {/* Placeholder counters — ready to wire to live data later */}
        <ScrollReveal variant="up" delay={200}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mb-16">
            <div className="p-6 rounded-2xl bg-background border border-border shadow-lg relative overflow-hidden group">
              <div className="absolute inset-0 bg-brand-accent opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none" />
              <p
                suppressHydrationWarning
                className="font-heading font-700 text-4xl sm:text-5xl mb-2 text-foreground"
              >
                {liveCreatorCount}
              </p>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Creators</p>
            </div>
            <div className="p-6 rounded-2xl bg-background border border-border shadow-lg relative overflow-hidden group">
              <div className="absolute inset-0 bg-brand-accent opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none" />
              <p
                suppressHydrationWarning
                className="font-heading font-700 text-4xl sm:text-5xl mb-2 text-foreground"
              >
                {liveBusinessCount}
              </p>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Businesses</p>
            </div>
            <div className="p-6 rounded-2xl bg-background border border-border shadow-lg relative overflow-hidden group">
              <div className="absolute inset-0 bg-brand-accent opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none" />
              <p className="font-heading font-700 text-4xl sm:text-5xl mb-2 text-foreground">Soon</p>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Launching</p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={300}>
          <Button
            onClick={() => scrollTo("join")}
            size="lg"
            className="font-semibold cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
          >
            Join before we launch
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
