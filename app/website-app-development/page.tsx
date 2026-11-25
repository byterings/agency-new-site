import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/sections/services/service-detail-page";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = services.find((item) => item.slug === "website-app-development");

export const metadata = createMetadata({
  title: "Website & App Development | Velora Studio",
  description: "Secure, scalable websites, web applications, and mobile apps engineered for modern businesses.",
  path: "/website-app-development"
});

export default function WebsiteAppDevelopmentPage() {
  if (!service) notFound();
  return <ServiceDetailPage service={service} />;
}
