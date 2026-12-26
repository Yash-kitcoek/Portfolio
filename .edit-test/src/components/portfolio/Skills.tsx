import { skills } from "../../data";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Technologies I build with and concepts I'm deepening.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((group) => (
          <div key={group.title} className="card">
            <h3 className="text-lg">{group.title}</h3>
            <Tags items={group.items} />
          </div>
        ))}
      </div>
    </Section>
  );
}
