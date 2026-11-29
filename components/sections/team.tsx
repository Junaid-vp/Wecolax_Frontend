import { ScrollReveal } from "@/components/scroll-reveal";
import { TEAM_MEMBERS } from "@/lib/constants";
import AccordionGallery from "@/components/ui/accordion-gallery";

export function TeamSection() {
  return (
    <section className="py-24 px-5">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal variant="up">
          <h2 className="font-heading font-700 text-3xl sm:text-4xl tracking-tight text-center mb-4">
            Three founders. One vision.
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-lg mx-auto">
            Building a simpler way for businesses and creators to work together.
          </p>
        </ScrollReveal>

        <div className="mt-8">
          <AccordionGallery 
            items={TEAM_MEMBERS.map(member => ({
              image: member.image,
              label: member.name,
              alt: member.role,
              linkedin: member.linkedin,
              instagram: member.instagram,
              imageClass: member.imageClass
            }))}
            defaultIndex={0}
            expandRatio={0.45}
            height={400}
            tilt={0}
            parallax={0}
          />
        </div>
      </div>
    </section>
  );
}
