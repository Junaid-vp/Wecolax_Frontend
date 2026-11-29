import { ScrollReveal } from "@/components/scroll-reveal";

export function WhyWereBuilding() {
  return (
    <section className="py-24 px-5">
      <div className="max-w-2xl mx-auto text-center">
        <ScrollReveal variant="up">
          <h2 className="font-heading font-700 text-3xl sm:text-4xl tracking-tight mb-10">
            Our goal is simple.
          </h2>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={100}>
          <p className="text-xl text-muted-foreground leading-relaxed mb-6">
            Make quality content easier to access for businesses and make paid
            opportunities easier to find for creators.
          </p>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={200}>
          <p className="text-lg font-medium text-foreground">
            Start local. Build trust. Then expand.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
