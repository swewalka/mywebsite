import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { ProjectGallery } from "@/components/work/ProjectGallery";
import { portfolio, type Project } from "@/config/portfolio";
import { withBasePath } from "@/config/paths";
import { siteUrl } from "@/config/site";

const projects: readonly Project[] = portfolio.projects;

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export const dynamicParams = false;

async function getProject(params: Props["params"]) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  const url = `${siteUrl}/projects/${project.id}/`;
  const title = `${project.title} | ${portfolio.name}`;
  return {
    title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.description,
      url,
      type: "article",
    },
    twitter: {
      card: "summary",
      title,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const index = projects.indexOf(project);
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <>
      <header className="project-detail-nav site-container">
        <Link className="nav-brand" href="/" aria-label={`${portfolio.name}, home`}>
          <span className="monogram">{portfolio.monogram}</span>
        </Link>
        <Link className="project-detail-back" href="/#work">
          <span aria-hidden="true">←</span> Selected work
        </Link>
      </header>
      <main className="project-detail site-container">
        <article>
          <header className="project-detail-header">
            <div>
              <p className="eyebrow">Selected work / {String(index + 1).padStart(2, "0")}</p>
              <h1>{project.title}</h1>
              {project.status && <p className="project-status">{project.status}</p>}
              <p className="project-detail-intro">{project.description}</p>
              {project.githubUrl && (
                <a
                  className="project-detail-external"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
                >
                  View on GitHub <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            <Image
              className="project-detail-planet"
              src={withBasePath(project.planet)}
              width={720}
              height={720}
              sizes="(max-width: 767px) 140px, 280px"
              alt=""
              aria-hidden="true"
            />
          </header>

          <div className="project-story">
            {project.sections.map((section) => (
              <section key={section.heading} className="project-story-section">
                <div className="project-story-text">
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.media && (
                  <div
                    className={`project-story-media${section.media.length > 1 ? " project-story-media--pair" : ""}${section.landscapePair ? " project-story-media--landscape" : ""}`}
                  >
                    {section.media.map((medium) => (
                      <figure key={medium.src} className={`project-story-figure project-story-figure--${medium.type}`}>
                        {medium.type === "image" ? (
                          <Image
                            src={withBasePath(medium.src)}
                            width={medium.width}
                            height={medium.height}
                            sizes="(max-width: 767px) calc(100vw - 48px), 460px"
                            alt={medium.alt}
                          />
                        ) : (
                          <video
                            src={withBasePath(medium.src)}
                            width={medium.width}
                            height={medium.height}
                            controls
                            playsInline
                            preload="metadata"
                            aria-label={medium.caption}
                          />
                        )}
                        {medium.caption && <figcaption>{medium.caption}</figcaption>}
                      </figure>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
          {project.gallery && project.gallery.length > 0 && (
            <ProjectGallery images={project.gallery} title={project.title} />
          )}
        </article>
        <nav className="project-detail-pagination" aria-label="Project navigation">
          <Link className="project-detail-back" href="/#work">
            <span aria-hidden="true">←</span> All projects
          </Link>
          <Link className="project-detail-next" href={`/projects/${nextProject.id}/`}>
            <span className="eyebrow">Next project</span>
            <span>{nextProject.title} <span aria-hidden="true">→</span></span>
          </Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
