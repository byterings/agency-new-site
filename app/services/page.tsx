import { ServicesSection } from "@/components/sections/home/services-section";
import { HomeCtaSection } from "@/components/sections/home/cta-section";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Services | Velora Studio",
  description: "Explore our website and app development, digital marketing, technical consulting, and business operations services.",
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      <ServicesSection />
      <HomeCtaSection />
    </>
  );
}
