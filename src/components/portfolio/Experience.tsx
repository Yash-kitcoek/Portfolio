import { experiences } from "../../data";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="grid gap-5">
        {experiences.map((job) => (
          <div key={job.company} className="card">
            <h3 className="text-xl">{job.role}</h3>
            <p>{job.company} · {job.type}</p>
            <p className="soft">{job.period} · {job.duration} · {job.location}</p>
            <ul className="list-disc pl-5 mt-4 space-y-2">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <Tags items={job.skills} />
            {job.repo && (
              <a href={job.repo} target="_blank" rel="noreferrer" className="link inline-block mt-4">
                View internship code on GitHub
              </a>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
