"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { portfolio, type Poster } from "@/config/portfolio";
import { withBasePath } from "@/config/paths";
import { Reveal } from "@/components/ui/Reveal";

const posters: readonly Poster[] = portfolio.arts.posters;

export function Arts() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const activePoster = posters[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  function movePoster(direction: number) {
    setActiveIndex((index) => (index + direction + posters.length) % posters.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      movePoster(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <>
      <section id="arts" className="section arts-section site-container" aria-labelledby="arts-heading">
        <Reveal className="arts-heading">
          <div className="section-heading">
            <p className="eyebrow">{portfolio.arts.eyebrow}</p>
            <h2 id="arts-heading">{portfolio.arts.title}</h2>
          </div>
          <p className="arts-description">{portfolio.arts.description}</p>
        </Reveal>

        <p className="poster-gallery-hint">Swipe to explore <span aria-hidden="true">→</span></p>
        <Reveal>
          <ul className="poster-gallery" aria-label="Poster gallery">
            {posters.map((poster, index) => (
              <li key={poster.id}>
                <figure className="poster-print">
                  <button
                    className="poster-button"
                    type="button"
                    aria-label={`View ${poster.title}${poster.placeholder ? " placeholder" : ""} poster full size`}
                    aria-haspopup="dialog"
                    onClick={() => {
                      setActiveIndex(index);
                      setIsOpen(true);
                    }}
                  >
                    <Image
                      src={withBasePath(poster.src)}
                      alt={poster.alt}
                      width={poster.width}
                      height={poster.height}
                      sizes="(max-width: 420px) calc(90vw - 36px), (max-width: 767px) min(420px, 90vw - 43px), (max-width: 1100px) 29vw, 400px"
                    />
                    <span className="poster-view" aria-hidden="true">View print ↗</span>
                  </button>
                  <figcaption className="poster-caption">
                    <div>
                      <h3>{poster.title}</h3>
                      <p>{poster.placeholder ? "Coming soon · Placeholder print" : poster.medium}</p>
                    </div>
                    <span className="poster-number" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <dialog
        ref={dialogRef}
        className="poster-dialog"
        aria-labelledby="poster-dialog-title"
        aria-describedby="poster-dialog-description"
        onClose={() => setIsOpen(false)}
        onKeyDown={handleKeyDown}
      >
        <div className="poster-dialog-header">
          <span className="eyebrow">{portfolio.arts.eyebrow}</span>
          <button
            className="poster-control"
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close poster viewer"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="poster-dialog-stage">
          <Image
            src={withBasePath(activePoster.src)}
            alt={activePoster.alt}
            width={activePoster.width}
            height={activePoster.height}
            sizes="(max-width: 767px) 85vw, 640px"
          />
        </div>
        <div className="poster-dialog-footer">
          <div aria-live="polite" aria-atomic="true">
            <h2 id="poster-dialog-title">{activePoster.title}</h2>
            <p id="poster-dialog-description">
              {activePoster.medium}{activePoster.placeholder ? " · Placeholder artwork" : ""}
            </p>
          </div>
          <div className="poster-pagination">
            <button
              className="poster-control"
              type="button"
              onClick={() => movePoster(-1)}
              aria-label="Previous poster"
            >
              <span aria-hidden="true">←</span>
            </button>
            <span className="poster-count" aria-live="polite" aria-atomic="true">
              {String(activeIndex + 1).padStart(2, "0")} / {String(posters.length).padStart(2, "0")}
            </span>
            <button
              className="poster-control"
              type="button"
              onClick={() => movePoster(1)}
              aria-label="Next poster"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
