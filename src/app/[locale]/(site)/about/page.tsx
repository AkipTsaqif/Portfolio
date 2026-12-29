import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, localizedPath } from "@/i18n/config";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = (await getDictionary(locale)).about;
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function AboutPage({
  params,
}: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = (await getDictionary(locale)).about;
  return (
    <div className="shell page-wrap">
      <header className="page-intro about-intro">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
      </header>
      <section className="about-grid">
        <Image
          className="about-portrait"
          src="/profile.webp"
          alt={t.portrait}
          width={960}
          height={1280}
          sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1240px) calc(50vw - 80px), 540px"
        />
        <div className="long-copy">
          <p className="lead">{t.lead}</p>
          <p>{t.paragraph1}</p>
          <p>{t.paragraph2}</p>
          <p className="about-ai-note">
            {t.aiDisclosure}{" "}
            <Link href={localizedPath(locale, "/ai-usage")}>
              {t.aiDisclosureLink}
            </Link>
          </p>
        </div>
      </section>
      <section className="about-section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">{t.experienceTitle}</h2>
        <ol className="experience-list">
          {t.experience.map((item) => (
            <li key={`${item.role}-${item.period}`}>
              <div className="experience-head">
                <h3>{item.role}</h3>
                <p className="experience-period">{item.period}</p>
              </div>
              <p className="experience-org">
                {item.company} · {item.location}
              </p>
              {item.description ? (
                <p className="experience-text">{item.description}</p>
              ) : null}
            </li>
          ))}
        </ol>
      </section>
      <section className="about-section" aria-labelledby="education-heading">
        <h2 id="education-heading">{t.educationTitle}</h2>
        <div className="education-item">
          <p className="education-degree">{t.education.degree}</p>
          <p className="experience-period">{t.education.period}</p>
        </div>
      </section>
      <section className="about-section" aria-labelledby="skills-heading">
        <h2 id="skills-heading">{t.skillsTitle}</h2>
        <ul className="skill-group-list">
          {t.skillGroups.map((group) => (
            <li key={group.label}>
              <span className="skill-group-label">{group.label}</span>
              <span className="skill-group-items">
                {group.items.join(", ")}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <div className="about-cta">
        <Link className="button-link" href={localizedPath(locale, "/contact")}>
          {t.cta} <ArrowIcon />
        </Link>
      </div>
    </div>
  );
}
