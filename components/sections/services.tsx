import { ScrollReveal } from "@/components/scroll-reveal";
import { Clapperboard, Camera, Video, Home, Mic, Scissors } from "lucide-react";

const services = [
  { icon: <Clapperboard className="w-8 h-8" />, title: "Reels", desc: "Short-form video content for social media" },
  { icon: <Camera className="w-8 h-8" />, title: "Photography", desc: "Professional photos for your brand" },
  { icon: <Video className="w-8 h-8" />, title: "UGC", desc: "Authentic user-generated content" },
  { icon: <Home className="w-8 h-8" />, title: "Property Videos", desc: "Real estate and property showcases" },
  { icon: <Mic className="w-8 h-8" />, title: "Events", desc: "Live event coverage and highlights" },
  { icon: <Scissors className="w-8 h-8" />, title: "Editing", desc: "Professional post-production editing" },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 px-5 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal variant="up">
          <h2 className="font-heading font-700 text-3xl sm:text-4xl tracking-tight text-center mb-16">
            What you can get
          </h2>
        </ScrollReveal>

        {/* Services grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} variant="up" delay={i * 80}>
              <div className="group p-6 rounded-xl border border-border bg-background
                hover:border-foreground/20 hover:shadow-lg
                transition-all duration-300 cursor-default
                hover:-translate-y-1">
                <span className="mb-4 block text-muted-foreground">{service.icon}</span>
                <h3 className="font-semibold text-base mb-1">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Creator value prop */}
        <ScrollReveal variant="up" delay={100}>
          <div className="mt-16 text-center">
            <h3 className="font-heading font-600 text-xl mb-4">For Creators</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {["Find jobs", "Build reputation", "Earn", "Get repeat clients"].map(
                (item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full border border-border text-sm font-medium
                      hover:bg-foreground hover:text-background transition-colors duration-300 cursor-default"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
