import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/sections/services/service-detail-page";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = services.find((item) => item.slug === "technical-consulting");

export const metadata = createMetadata({
  title: "Technical Consulting | Velora Studio",
  description: "Senior-led technical advisory, architecture planning, infrastructure guidance, and software delivery reviews.",
  path: "/technical-consulting"
});

export default function TechnicalConsultingPage() {
  if (!service) notFound();
  return <ServiceDetailPage service={service} />;
}
