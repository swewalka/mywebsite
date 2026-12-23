"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProjectImage } from "@/config/portfolio";
import { withBasePath } from "@/config/paths";

export function ProjectGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const activeImage = images[activeIndex];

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

  function move(direction: number) {
    setActiveIndex((index) => (index + direction + images.length) % images.length);
  }

  return (
    <section className="project-process-gallery" aria-labelledby="process-gallery-heading">
      <h2 id="process-gallery-heading">Behind the build.</h2>
      <ul className="project-process-grid">
        {images.map((image, index) => (
          <li key={image.src}>
            <button
              type="button"
              className="project-process-photo"
              aria-label={`View ${image.alt} full size`}
              aria-haspopup="dialog"
              onClick={() => {
                setActiveIndex(index);
                setIsOpen(true);
              }}
            >
              <Image
                src={withBasePath(image.src)}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 767px) 45vw, 30vw"
              />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        className="poster-dialog"
        aria-label={`${title} process gallery`}
        onClose={() => setIsOpen(false)}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="poster-dialog-header">
          <span className="eyebrow">{title}</span>
          <button type="button" className="poster-control" aria-label="Close gallery" onClick={() => dialogRef.current?.close()}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="poster-dialog-stage">
          {isOpen && (
            <Image
              src={withBasePath(activeImage.src)}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              sizes="100vw"
            />
          )}
        </div>
        <div className="poster-dialog-footer">
          <p aria-live="polite">{activeImage.caption ?? activeImage.alt}</p>
          <div className="poster-pagination">
            <button type="button" className="poster-control" aria-label="Previous photo" onClick={() => move(-1)}>←</button>
            <span className="poster-count" aria-live="polite">{activeIndex + 1} / {images.length}</span>
            <button type="button" className="poster-control" aria-label="Next photo" onClick={() => move(1)}>→</button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
