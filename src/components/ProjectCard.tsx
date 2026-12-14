import type { ProjectEntry } from "@/data/projects";
import type { Lang } from "@/lib/preferences";

export function ProjectCard({ project, lang }: { project: ProjectEntry; lang: Lang }) {
  const highlights = project.highlights[lang];

  const content = (
    <>
      <div>
        <h3 className="proj-title">{project.title[lang]}</h3>
        {highlights.length === 1 ? (
          <p className="proj-desc">{highlights[0]}</p>
        ) : (
          <ul className="proj-bullets">
            {highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="proj-card-foot">
        <div className="proj-tags">{project.technologies.join(" · ")}</div>
      </div>
    </>
  );

  if (!project.github) {
    return <article className="proj-card">{content}</article>;
  }

  return (
    <a className="proj-card" href={project.github} target="_blank" rel="noreferrer">
      {content}
    </a>
  );
}
