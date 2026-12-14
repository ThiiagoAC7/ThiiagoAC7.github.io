import * as React from "react";

import { ProjectRow } from "@/components/ProjectRow";
import { PROJECTS } from "@/data/projects";
import type { Lang } from "@/lib/preferences";

const COPY = {
  en: {
    showMore: (n: number) => `Show ${n} more projects`,
    showLess: "Hide extra entries",
  },
  pt: {
    showMore: (n: number) => `Mostrar mais ${n} projetos`,
    showLess: "Ocultar projetos extras",
  },
} as const;

export function ProjectList({ lang }: { lang: Lang }) {
  const [expanded, setExpanded] = React.useState(false);
  const copy = COPY[lang];
  const featured = PROJECTS.filter((p) => p.featured);
  const extra = PROJECTS.filter((p) => !p.featured);

  return (
    <div>
      {featured.map((project) => (
        <ProjectRow key={project.id} project={project} lang={lang} />
      ))}

      {expanded ? (
        <div className="extra-wrap">
          {extra.map((project) => (
            <ProjectRow key={project.id} project={project} lang={lang} />
          ))}
        </div>
      ) : null}

      {extra.length > 0 ? (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="no-print more-btn"
        >
          {expanded ? copy.showLess : copy.showMore(extra.length)}
        </button>
      ) : null}
    </div>
  );
}
