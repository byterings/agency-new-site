import { SectionHeader } from "@/components/ui/section-header";

const steps = [
  {
    number: "01",
    title: "Understand the challenge",
    description: "We start with your goals, constraints, customers, and the systems you already rely on."
  },
  {
    number: "02",
    title: "Build the right plan",
    description: "We define a clear scope and connect the right technical, marketing, or operations expertise."
  },
  {
    number: "03",
    title: "Deliver and improve",
    description: "We work through implementation with clear milestones, then use results to guide what comes next."
  }
];

export function ProcessSection() {
  return (
    <section className="section-space">
      <div className="shell">
        <SectionHeader
          eyebrow="How We Work"
          title="A clear path from challenge to meaningful progress."
          description="Good work starts with understanding the business, then moves through focused delivery and continuous improvement."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((step) => (
            <article key={step.number} className="glass-panel rounded-3xl p-7 md:p-8">
              <div className="text-sm font-semibold tracking-[0.2em] text-brand-cyan">{step.number}</div>
              <h3 className="mt-5 text-2xl text-brand-ink">{step.title}</h3>
              <p className="mt-4 text-sm leading-7">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
