import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Service } from "@/types/content";
import { services } from "@/data/services";
import { MagneticButton } from "@/components/animation/magnetic-button";

export function ServiceDetailPage({ service }: { service: Service }) {
  const relatedServices = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <section className="section-space pt-12 md:pt-20">
        <div className="shell">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-brand-ink">
            <ArrowLeft className="h-4 w-4" /> All services
          </Link>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-brand-cyan">{service.eyebrow}</div>
              <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight text-brand-ink md:text-7xl">
                {service.title}
              </h1>
            </div>
            <div>
              <p className="text-lg leading-8 text-muted">{service.description}</p>
              <div className="mt-7">
                <MagneticButton href="/contact" label="Book a Strategy Call" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="shell grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="glass-panel rounded-[2rem] p-8 md:p-10">
            <div className="text-xs uppercase tracking-[0.28em] text-brand-cyan">What this service supports</div>
            <ul className="mt-7 space-y-5">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3 text-base leading-7 text-brand-ink">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-brand-cyan" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-panel rounded-[2rem] p-8 md:p-10">
            <div className="text-xs uppercase tracking-[0.28em] text-brand-cyan">Scope of work</div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {service.details.map((detail, index) => (
                <div key={detail} className="rounded-2xl border border-border bg-panel p-5">
                  <div className="text-sm font-semibold text-brand-cyan">0{index + 1}</div>
                  <p className="mt-3 text-sm leading-7 text-brand-ink">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="shell">
          <div className="glass-panel flex flex-col gap-6 rounded-[2rem] p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-2xl">
              <div className="text-xs uppercase tracking-[0.28em] text-brand-cyan">Related services</div>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {relatedServices.map((item) => (
                  <Link key={item.slug} href={item.href} className="inline-flex items-center gap-2 text-sm text-brand-ink hover:text-brand-cyan">
                    {item.title}<ArrowUpRight className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/contact" className="shrink-0 rounded-full border border-border px-6 py-3 text-sm font-semibold text-brand-ink transition hover:bg-brand-peach">
              Discuss your goals
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
