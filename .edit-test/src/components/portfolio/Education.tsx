import { education } from "../../data";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="card">
        <h3 className="text-xl">{education.degree}</h3>
        <p>{education.college}</p>
        <p className="soft">{education.period} · {education.location}</p>
        <p className="soft">{education.marks}</p>
        <p className="soft">Languages: {education.languages}</p>
        <Tags items={education.subjects} />
      </div>
    </Section>
  );
}
