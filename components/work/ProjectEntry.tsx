"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import type { Project } from "@/config/portfolio";
import { ProjectPlanet } from "./ProjectPlanet";

type ProjectEntryProps = {
  project: Project;
  index: number;
  total: number;
  carouselRef: RefObject<HTMLDivElement | null>;
};

export function ProjectEntry({
  project,
  index,
  total,
  carouselRef,
}: ProjectEntryProps) {
  const reduceMotion = useReducedMotion();
  const entryRef = useRef<HTMLElement>(null);
  const [isMobileCarousel, setIsMobileCarousel] = useState(false);
  const orientation = index % 2 === 0 ? "planet-left" : "planet-right";
  const detailHref = `/projects/${project.id}/`;
  const { scrollXProgress } = useScroll({
    container: carouselRef,
    target: entryRef,
    axis: "x",
    offset: ["start end", "end start"],
  });
  const planetX = useTransform(
    scrollXProgress,
    [0, 0.5, 1],
    ["-42vw", "0vw", "42vw"],
  );
  const planetScale = useTransform(scrollXProgress, [0, 0.5, 1], [0.68, 1, 0.68]);
  const planetOpacity = useTransform(scrollXProgress, [0, 0.5, 1], [0.28, 1, 0.28]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateCarouselMode = () => setIsMobileCarousel(mediaQuery.matches);

    updateCarouselMode();
    mediaQuery.addEventListener("change", updateCarouselMode);

    return () => mediaQuery.removeEventListener("change", updateCarouselMode);
  }, []);

  const animateWithCarousel = isMobileCarousel && !reduceMotion;

  return (
    <article
      ref={entryRef}
      className={`project-entry project-entry--${orientation}`}
      aria-label={`Project ${index + 1} of ${total}: ${project.title}`}
    >
      <Link
        href={detailHref}
        className="project-visual"
        aria-label={`Explore ${project.title}`}
      >
        <motion.div
          className="project-planet-carousel-motion"
          style={
            animateWithCarousel
              ? {
                  x: planetX,
                  scale: planetScale,
                  opacity: planetOpacity,
                }
              : undefined
          }
        >
          <ProjectPlanet
            project={project}
            projectIndex={index}
            isMobileCarousel={isMobileCarousel}
          />
        </motion.div>
      </Link>

      <div className="project-copy">
        <motion.div
          className="project-copy-content"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{
            duration: 0.58,
            delay: reduceMotion ? 0 : 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="project-index">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
          <h3>
            <Link href={detailHref}>{project.title}</Link>
          </h3>
          {project.status ? <p className="project-status">{project.status}</p> : null}
          <p className="project-description">{project.description}</p>
        </motion.div>
        <motion.div
          className="project-links"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{
            duration: 0.5,
            delay: reduceMotion ? 0 : 0.14,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Link href={detailHref} aria-label={`Explore ${project.title}`}>
            Explore project <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </div>
    </article>
  );
}
