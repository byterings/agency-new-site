import { SectionHeader } from "@/components/ui/section-header";
import { ServiceCard } from "@/components/ui/service-card";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section id="services" className="section-space scroll-mt-28">
      <div className="shell">
        <SectionHeader
          eyebrow="Four Core Services"
          title="Integrated services built for measurable business growth."
          description="From digital product development and marketing to technical consulting and business operations support."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <div key={service.title}>
              <ServiceCard service={service} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
