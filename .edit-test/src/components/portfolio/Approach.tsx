import { steps } from "../../data";
import { Section } from "./Section";

export function Approach() {
  return (
    <Section id="approach" title="How I Build" subtitle="Three principles that show up in every project below.">
      <div className="grid md:grid-cols-3 gap-5">
        {steps.map((step) => (
          <div key={step.title} className="card bg-blue-600">
            <h3 className="text-lg">{step.title}</h3>
            <p className="soft mt-2">{step.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
