"use client";

import { ScrollReveal } from "@/components/scroll-reveal";
import { Button, buttonVariants } from "@/components/ui/button";
import { Building2, Video } from "lucide-react";
import Link from "next/link";

export function JoinBeforeLaunch() {

  return (
    <section id="join" className="py-20 md:py-24 px-5">
      <div className="max-w-4xl mx-auto w-full">
        <ScrollReveal variant="up">
          <h2 className="font-heading font-700 text-3xl sm:text-4xl tracking-tight text-center mb-10 md:mb-16">
            Join before launch
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Business card */}
          <ScrollReveal variant="left">
            <div className="p-8 rounded-xl border border-border bg-background
              hover:border-foreground/20 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
              <Building2 className="w-8 h-8 text-muted-foreground mb-4" />
              <h3 className="font-heading font-600 text-xl mb-3">
                Are you a business?
              </h3>
              <p className="text-muted-foreground text-sm mb-6 flex-1">
                Join our early business community and get access to creators when we launch.
              </p>
              <Link
                href="/join/business"
                className={buttonVariants({
                  className: "w-full font-semibold cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-transform duration-200"
                })}
              >
                Join as Business →
              </Link>
            </div>
          </ScrollReveal>

          {/* Creator card */}
          <ScrollReveal variant="right">
            <div className="p-8 rounded-xl border border-border bg-background
              hover:border-foreground/20 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
              <Video className="w-8 h-8 text-muted-foreground mb-4" />
              <h3 className="font-heading font-600 text-xl mb-3">
                Are you a creator?
              </h3>
              <p className="text-muted-foreground text-sm mb-6 flex-1">
                Join early and be among the first creators to receive opportunities.
              </p>
              <Link
                href="/join/creator"
                className={buttonVariants({
                  variant: "outline",
                  className: "w-full font-semibold cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-transform duration-200"
                })}
              >
                Join as Creator →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
