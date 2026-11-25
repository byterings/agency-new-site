import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/sections/services/service-detail-page";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = services.find((item) => item.slug === "business-support");

export const metadata = createMetadata({
  title: "Business Support & Operations | Velora Studio",
  description: "Operational advisory, workflow automation, and scalable business support frameworks, launching Q4 2026.",
  path: "/business-support"
});

export default function BusinessSupportPage() {
  if (!service) notFound();
  return <ServiceDetailPage service={service} />;
}
