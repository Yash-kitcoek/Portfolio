import { about } from "../../data";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About Me" subtitle="Builder. Independent shipper. Curious about ML.">
      <div className="card space-y-4">
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
