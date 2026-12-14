import type { ProjectEntry } from "@/data/projects";
import type { Lang } from "@/lib/preferences";

const COPY = {
  en: {
    repo: "repo ↗",
    ongoing: "ongoing",
  },
  pt: {
    repo: "repo ↗",
    ongoing: "em andamento",
  },
} as const;

export function ProjectRow({ project, lang }: { project: ProjectEntry; lang: Lang }) {
  const copy = COPY[lang];
  const highlights = project.highlights[lang];

  return (
    <article className="pub">
      <div className="pub-top">
        <h3 className="pub-title">{project.title[lang]}</h3>
        <span className="pub-meta">
          {project.year?.[lang]}
          {project.year && (project.github || project.ongoing) ? " · " : null}
          {project.github ? (
            <a href={project.github} target="_blank" rel="noreferrer">
              {copy.repo}
            </a>
          ) : project.ongoing ? (
            copy.ongoing
          ) : null}
        </span>
      </div>

      {highlights.length === 1 ? (
        <p className="pub-desc">{highlights[0]}</p>
      ) : (
        <ul className="pub-bullets">
          {highlights.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}

      <div className="pub-tags">{project.technologies.join(" · ")}</div>
    </article>
  );
}
