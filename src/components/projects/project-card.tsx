import Image from "next/image";
import Link from "next/link";
import type { ResolvedProject } from "@/data/projects";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/config";

export function ProjectCard({
  project,
  index,
  locale = "en",
}: {
  project: ResolvedProject;
  index: number;
  locale?: Locale;
}) {
  const href = localizedPath(locale, `/projects/${project.slug}`);
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="project-card">
      <Link
        href={href}
        className={`project-visual visual-${project.accent}`}
        tabIndex={-1}
        aria-hidden="true"
      >
        <span className="visual-index">{number}</span>
        {project.image ? (
          project.image.orientation === "portrait" ? (
            <span className="visual-phone">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(max-width: 760px) 40vw, 280px"
                className="visual-image"
              />
            </span>
          ) : (
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(max-width: 760px) calc(155vw - 62px), (max-width: 1240px) calc(90vw - 95px), 1025px"
              className="visual-image"
            />
          )
        ) : (
          <div className="visual-window" aria-hidden="true">
            <span />
            <span />
            <span />
            <strong>{project.title}</strong>
          </div>
        )}
      </Link>
      <div className="project-card-copy">
        <div>
          <p className="project-meta">
            {project.role} · {project.period}
          </p>
          <h3>
            <Link href={href}>{project.title}</Link>
          </h3>
          <p>{project.summary}</p>
        </div>
        <Link
          className="circle-link"
          href={href}
          tabIndex={-1}
          aria-hidden="true"
        >
          <ArrowIcon />
        </Link>
      </div>
    </article>
  );
}
