"use client";

import { ScrollReveal } from "@/components/scroll-reveal";
import { BusinessForm } from "@/components/forms/business-form";
import { CreatorForm } from "@/components/forms/creator-form";
import { Separator } from "@/components/ui/separator";
import { Building2, Video } from "lucide-react";

export function RegistrationForms() {
  return (
    <section className="py-24 px-5">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal variant="up">
          <div className="text-center mb-4">
            <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">
              Built with our community
            </p>
          </div>
          <h2 className="font-heading font-700 text-3xl sm:text-4xl tracking-tight text-center mb-4">
            Have an idea? Tell us.
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-lg mx-auto">
            What would make finding/creating content easier for you?
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 md:gap-8">
          {/* Business Form */}
          <div id="business-form">
            <ScrollReveal variant="left">
              <div className="sticky top-20">
                <div className="p-8 rounded-2xl border border-border bg-background">
                  <div className="flex items-center gap-3 mb-6">
                    <Building2 className="w-6 h-6 text-foreground" />
                    <h3 className="font-heading font-600 text-xl">
                      Join as a Business
                    </h3>
                  </div>
                  <BusinessForm />
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Creator Form */}
          <div id="creator-form">
            <ScrollReveal variant="right">
              <div className="sticky top-20">
                <div className="p-8 rounded-2xl border border-border bg-background">
                  <div className="flex items-center gap-3 mb-6">
                    <Video className="w-6 h-6 text-foreground" />
                    <h3 className="font-heading font-600 text-xl">
                      Join as a Creator
                    </h3>
                  </div>
                  <CreatorForm />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
