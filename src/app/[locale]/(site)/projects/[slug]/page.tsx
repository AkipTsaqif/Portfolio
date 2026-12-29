import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { getProject, projects, resolveProject } from "@/data/projects";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, localizedPath } from "@/i18n/config";

export function generateStaticParams() {
  return projects.flatMap((project) =>
    ["en", "id"].map((locale) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { slug, locale } = await params;
  if (!isLocale(locale)) return {};
  const project = getProject(slug);
  if (!project) return {};
  const resolved = resolveProject(project, locale);
  return { title: resolved.title, description: resolved.summary };
}

export default async function ProjectPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { slug, locale } = await params;
  if (!isLocale(locale)) notFound();
  const rawProject = getProject(slug);
  if (!rawProject) notFound();
  const project = resolveProject(rawProject, locale);
  const t = (await getDictionary(locale)).projects;

  return (
    <article className="shell page-wrap case-study">
      <Link className="back-link" href={localizedPath(locale, "/projects")}>
        ← {t.all}
      </Link>
      <header className="case-header">
        <p className="eyebrow">
          {project.role} · {project.period}
        </p>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </header>
      {project.image ? (
        project.image.orientation === "portrait" ? (
          <figure className="case-figure case-figure-portrait">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              sizes="(max-width: 400px) calc(100vw - 40px), 360px"
              preload
              className="case-image case-image-portrait"
            />
          </figure>
        ) : (
          <figure className="case-figure">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1240px) calc(100vw - 80px), 1160px"
              preload
              className="case-image"
            />
          </figure>
        )
      ) : (
        <div className={`case-hero visual-${project.accent}`}>
          <div className="visual-window" aria-hidden="true">
            <span />
            <span />
            <span />
            <strong>{project.title}</strong>
          </div>
        </div>
      )}
      <div className="case-grid">
        <div>
          <p className="eyebrow">{t.overview}</p>
          <p className="case-description">{project.description}</p>
        </div>
        <dl>
          <div>
            <dt>{t.role}</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>{t.period}</dt>
            <dd>{project.period}</dd>
          </div>
          <div>
            <dt>{t.stack}</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
          {project.availability ? (
            <div>
              <dt>{t.availability}</dt>
              <dd>{project.availability}</dd>
            </div>
          ) : null}
        </dl>
      </div>
      <section
        className="case-highlights"
        aria-labelledby="case-highlights-title"
      >
        <h2 id="case-highlights-title">{t.highlights}</h2>
        <ul>
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </section>
      <div className="case-actions">
        {project.liveUrl?.startsWith("/") ? (
          <Link
            className="button-link"
            href={localizedPath(locale, project.liveUrl)}
          >
            {t.openLive} <ArrowIcon />
          </Link>
        ) : project.liveUrl ? (
          <a className="button-link" href={project.liveUrl}>
            {t.openLive} <ArrowIcon />
          </a>
        ) : null}
        {project.repositoryUrl ? (
          <a className="button-link" href={project.repositoryUrl}>
            {t.viewSource} <ArrowIcon />
          </a>
        ) : null}
        <Link className="button-link" href={localizedPath(locale, "/contact")}>
          {t.discuss} <ArrowIcon />
        </Link>
      </div>
    </article>
  );
}
