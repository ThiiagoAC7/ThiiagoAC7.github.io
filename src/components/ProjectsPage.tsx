import { ProjectRow } from "@/components/ProjectRow";
import { SIDE_PROJECTS } from "@/data/sideProjects";
import type { Lang } from "@/lib/preferences";

const COPY = {
  en: {
    title: "Projects",
    lead: "Side projects I am currently working on",
  },
  pt: {
    title: "Projetos",
    lead: "Projetos pessoais em que estou trabalhando atualmente",
  },
} as const;

export function ProjectsPage({ lang }: { lang: Lang }) {
  const copy = COPY[lang];

  return (
    <section className="sec">
      <div className="sec-head page-head">
        <h2>{copy.title}</h2>
        <span className="page-head-meta">{SIDE_PROJECTS.length}</span>
      </div>

      <p className="page-lead">{copy.lead}</p>

      <div>
        {SIDE_PROJECTS.map((project) => (
          <ProjectRow key={project.id} project={project} lang={lang} />
        ))}
      </div>
    </section>
  );
}
