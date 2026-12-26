import { projects } from "../../data";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function Projects() {
  return (
    <Section id="projects" title="Projects" subtitle="AI and full-stack systems I've designed, built, and shipped.">
      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((project) => (
          <div key={project.title} className="card flex flex-col">
            <p className="soft text-sm">{project.status}</p>
            <h3 className="text-2xl">{project.title}</h3>
            <p className="link">{project.tag}</p>
            <p className="soft mt-3">{project.description}</p>
            <ul className="list-disc pl-5 mt-4">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <Tags items={project.tech} />

            <div className="flex flex-wrap gap-3 mt-auto pt-6">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="button">Live Demo</a>
              )}
              <a href={project.github} target="_blank" rel="noreferrer" className="button button-outline">GitHub</a>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
