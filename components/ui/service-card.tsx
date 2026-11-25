import { ComponentType } from "react";
import Link from "next/link";
import * as Icons from "lucide-react";
import { Service } from "@/types/content";
import { Reveal } from "@/components/animation/reveal";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = Icons[service.icon as keyof typeof Icons] as ComponentType<{ className?: string }>;

  return (
    <Reveal delay={index * 0.08}>
      <Link href={service.href} className="glass-panel group block h-full rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-cyan/40">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-cyan/18 text-brand-cyan">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="mt-6 text-2xl text-brand-ink">{service.title}</h3>
        <p className="mt-4 text-sm leading-7">{service.description}</p>
        <ul className="mt-6 space-y-3 text-sm text-muted">
          {service.benefits.map((benefit) => (
            <li key={benefit} className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-peach" />
              {benefit}
            </li>
          ))}
        </ul>
        <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink">
          Explore service <span aria-hidden="true">→</span>
        </span>
      </Link>
    </Reveal>
  );
}
