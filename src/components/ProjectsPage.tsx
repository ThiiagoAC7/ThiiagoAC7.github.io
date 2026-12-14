import { ProjectCard } from "@/components/ProjectCard";
import { SIDE_PROJECTS } from "@/data/sideProjects";
import type { Lang } from "@/lib/preferences";

const COPY = {
  en: {
    title: "Projects",
    lead: "Personal projects I build for myself",
  },
  pt: {
    title: "Projetos",
    lead: "Projetos pessoais que desenvolvo para mim",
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

      <div className="proj-grid">
        {SIDE_PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} lang={lang} />
        ))}
      </div>
    </section>
  );
}
