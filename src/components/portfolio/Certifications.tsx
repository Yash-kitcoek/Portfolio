import { achievements, certificates, extracurricular } from "../../data";
import { Section } from "./Section";

export function Certifications() {
  return (
    <Section id="achievements" title="Achievements & Certifications" subtitle="Hackathons, competitive coding and continuous learning.">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="card">
          <h3 className="text-lg">Achievements</h3>
          <ul className="list-disc pl-5 mt-3 space-y-2">
            {achievements.map((item) => (
              <li key={item.event}><b>{item.title}</b>, {item.event}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3 className="text-lg">Certificates</h3>
          <ul className="list-disc pl-5 mt-3 space-y-2">
            {certificates.map((item) => (
              <li key={item.title}><b>{item.title}</b>, {item.platform}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="soft mt-5">Extracurricular: {extracurricular}</p>
    </Section>
  );
}
