import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/sections/services/service-detail-page";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = services.find((item) => item.slug === "digital-marketing");

export const metadata = createMetadata({
  title: "Digital Marketing | Velora Studio",
  description: "Full-suite digital marketing across SEO, paid media, conversion optimization, and analytics.",
  path: "/digital-marketing"
});

export default function DigitalMarketingPage() {
  if (!service) notFound();
  return <ServiceDetailPage service={service} />;
}
