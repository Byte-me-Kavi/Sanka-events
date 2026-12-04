"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type LightboxItem = { src: string; alt: string; caption: string; w: number; h: number };

/** Index of the "all photos" grid view; any other number is that photo, null is closed. */
export const GRID = -1;

// Full-screen gallery on a native <dialog> (focus trap and Esc for free).
// Two views: a grid of every photo, and one photo at a time with a filmstrip to jump around.
export default function Lightbox({
  items,
  index,
  onIndex,
  onClose,
  title = "Photos",
}: {
  items: LightboxItem[];
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
  title?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [dir, setDir] = useState(0);
  const open = index !== null;
  const grid = index === GRID;
  const item = index !== null && index >= 0 ? items[index] : null;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.classList.add("modal-open");
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const handleClose = () => {
      document.documentElement.classList.remove("modal-open");
      onClose();
    };
    d.addEventListener("close", handleClose);
    return () => d.removeEventListener("close", handleClose);
  }, [onClose]);

  // keep the current thumbnail in view in the filmstrip
  useEffect(() => {
    if (index === null || index < 0) return;
    strip.current
      ?.querySelector<HTMLElement>(`[data-i="${index}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index]);

  const go = (step: number) => {
    if (index === null || index < 0) return;
    setDir(step);
    onIndex((index + step + items.length) % items.length);
  };
  const show = (i: number) => {
    setDir(0);
    onIndex(i);
  };
  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className={`lightbox${grid ? " is-grid" : ""}`}
      aria-label={`${title}, photo gallery`}
      onKeyDown={(e) => {
        if (grid) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <header className="lb-bar">
        <p className="lb-title">
          <strong>{title}</strong>
          <span>
            {item ? `${index! + 1} of ${items.length}` : `${items.length} ${items.length === 1 ? "photo" : "photos"}`}
          </span>
        </p>
        {item && items.length > 1 && (
          <button type="button" className="lb-pill" onClick={() => show(GRID)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
            </svg>
            All photos
          </button>
        )}
        <button type="button" className="lb-icon" onClick={close} aria-label="Close gallery">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </header>

      {grid ? (
        <div className="lb-grid-wrap">
          <ul className="lb-grid">
            {items.map((p, i) => (
              <li key={p.src}>
                <button type="button" onClick={() => show(i)} aria-label={`Open photo ${i + 1}: ${p.alt}`}>
                  <Image src={p.src} alt="" fill sizes="(max-width: 600px) 50vw, 260px" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        item && (
          <div
            className="lb-stage"
            onClick={(e) => e.target === e.currentTarget && close()}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <figure className="lightbox-figure" key={item.src} data-dir={dir} data-small={item.w < 800 || undefined}>
              <Image src={item.src} alt={item.alt} width={item.w} height={item.h} sizes="90vw" />
              <figcaption>{item.caption}</figcaption>
            </figure>
            {items.length > 1 && (
              <>
                <button type="button" className="lb-icon lb-nav lb-prev" onClick={() => go(-1)} aria-label="Previous photo">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                <button type="button" className="lb-icon lb-nav lb-next" onClick={() => go(1)} aria-label="Next photo">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
          </div>
        )
      )}

      {item && items.length > 1 && (
        <div className="lb-strip" ref={strip} role="group" aria-label="Jump to a photo">
          {items.map((p, i) => (
            <button
              key={p.src}
              type="button"
              data-i={i}
              aria-label={`Photo ${i + 1}`}
              aria-current={i === index || undefined}
              onClick={() => show(i)}
            >
              <Image src={p.src} alt="" fill sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </dialog>
  );
}
