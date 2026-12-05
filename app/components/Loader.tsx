"use client";

import { useEffect, useRef, useState } from "react";

// First-visit loader. Stage lights sweep the night sky while the first screen loads, then converge
// on the logo before it lifts like a theatre curtain.
//
// It can never trap the page:
// - the safety timer starts before anything else, and any error finishes the loader
// - CSS hides it after a few seconds even if JavaScript never runs (see .loader in globals.css)
// - scrolling is never locked; a scroll, key press or tap simply skips to the reveal

type Phase = "loading" | "finale" | "exit" | "gone";

const MIN_MS = 1500; // long enough for the choreography to read
const MAX_MS = 4500; // hard cap on waiting for assets
const FINALE_MS = 1000;
const EXIT_MS = 900;
const FAST_MS = 150;

const BEAMS = [
  { x: 0.1, speed: 0.55, phase: 0.2, amp: 24, rose: false },
  { x: 0.3, speed: 0.7, phase: 2.1, amp: 20, rose: true },
  { x: 0.7, speed: 0.62, phase: 4.0, amp: 20, rose: true },
  { x: 0.9, speed: 0.5, phase: 1.1, amp: 24, rose: false },
];

function markDone() {
  document.documentElement.dataset.introDone = "1";
  window.dispatchEvent(new Event("sanka:intro-done"));
}

export default function Loader() {
  const [phase, setPhase] = useState<Phase>("loading");
  const beamRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const markRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const html = document.documentElement;
    let seen = html.classList.contains("seen-intro");
    try {
      seen = seen || sessionStorage.getItem("sanka-intro") === "1";
    } catch {}
    if (seen) {
      const id = window.setTimeout(() => {
        setPhase("gone");
        markDone();
      }, 0);
      return () => window.clearTimeout(id);
    }

    const timers: number[] = [];
    let raf = 0;
    let stopped = false;
    let finaleAt = -1;
    let exited = false;
    let skipped = false;

    const exit = () => {
      if (exited) return;
      exited = true;
      setPhase("exit");
      markDone();
      try {
        sessionStorage.setItem("sanka-intro", "1");
      } catch {}
      timers.push(
        window.setTimeout(() => {
          stopped = true;
          cancelAnimationFrame(raf);
          setPhase("gone");
        }, EXIT_MS),
      );
    };
    const beginFinale = () => {
      if (finaleAt >= 0) return;
      finaleAt = performance.now();
      setPhase("finale");
      timers.push(window.setTimeout(exit, skipped ? FAST_MS : FINALE_MS));
    };
    // safety first: whatever happens below, the page is revealed
    timers.push(window.setTimeout(beginFinale, MAX_MS + 300));
    timers.push(window.setTimeout(exit, MAX_MS + 300 + FINALE_MS + 200));

    skipRef.current = () => {
      if (skipped) return;
      skipped = true;
      if (finaleAt >= 0) exit();
      else beginFinale();
    };
    const skipKeys = new Set(["Escape", "Enter", " ", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"]);
    const onKey = (e: KeyboardEvent) => skipKeys.has(e.key) && skipRef.current();
    const onIntent = () => skipRef.current();
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onIntent, { passive: true });
    window.addEventListener("touchmove", onIntent, { passive: true });

    let onResize = () => {};
    const cleanup = () => {
      stopped = true;
      cancelAnimationFrame(raf);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onIntent);
      window.removeEventListener("touchmove", onIntent);
      window.removeEventListener("resize", onResize);
    };

    try {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // progress: fonts plus the images in the first screen (not the whole page)
      let target = 0;
      const tasks: Promise<unknown>[] = [document.fonts ? document.fonts.ready : Promise.resolve()];
      document.querySelectorAll<HTMLImageElement>(".hero img, .nav img").forEach((img) => {
        if (img.loading === "lazy" || img.getBoundingClientRect().top > window.innerHeight) return;
        tasks.push(
          img.complete
            ? Promise.resolve()
            : new Promise((res) => {
                img.addEventListener("load", res, { once: true });
                img.addEventListener("error", res, { once: true });
              }),
        );
      });
      let settled = 0;
      tasks.forEach((t) =>
        t.then(() => {
          settled++;
          target = settled / tasks.length;
        }),
      );

      const aims: number[] = [];
      const measureAims = () => {
        const m = markRef.current?.getBoundingClientRect();
        const cx = m ? m.left + m.width / 2 : window.innerWidth / 2;
        const cy = m ? m.top + m.height / 2 : window.innerHeight * 0.42;
        BEAMS.forEach((b, i) => {
          aims[i] = (Math.atan2(cx - b.x * window.innerWidth, window.innerHeight * 0.92 - cy) * 180) / Math.PI;
        });
      };
      measureAims();
      onResize = () => measureAims();
      window.addEventListener("resize", onResize);

      const start = performance.now();
      let shown = 0;

      const frame = (now: number) => {
        try {
          const elapsed = now - start;
          const floor = skipped ? 1 : Math.min(1, elapsed / MIN_MS);
          shown += ((skipped ? 1 : target) - shown) * (reduce ? 1 : 0.1);
          const p = Math.min(shown, floor, 1);
          if (p >= 0.995) beginFinale();
          const f = finaleAt < 0 ? 0 : Math.min(1, (now - finaleAt) / 800);
          const ease = 1 - Math.pow(1 - f, 3);
          const t = now / 1000;

          markRef.current?.style.setProperty("--p", p.toFixed(2));
          BEAMS.forEach((b, i) => {
            const el = beamRefs.current[i];
            if (!el) return;
            const sweep = reduce ? (b.x < 0.5 ? 14 : -14) : Math.sin(t * b.speed + b.phase) * b.amp;
            el.style.rotate = `${sweep + (aims[i] - sweep) * ease}deg`;
          });

        } catch {
          exit();
          return;
        }
        if (!stopped) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    } catch {
      // drawing is decoration; if anything fails, reveal the site straight away
      exit();
    }

    return cleanup;
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`loader is-${phase}`}
      role="status"
      aria-label="Loading Snehaye Nagaraya"
      aria-busy={phase === "loading"}
      onClick={() => skipRef.current()}
    >
      <span className="loader-stars" aria-hidden="true" />
      <div className="loader-beams" aria-hidden="true">
        {BEAMS.map((b, i) => (
          <span
            key={i}
            ref={(el) => {
              beamRefs.current[i] = el;
            }}
            className={`loader-beam${b.rose ? " loader-beam--rose" : ""}`}
            style={{ left: `${b.x * 100}%` }}
          />
        ))}
      </div>

      <div className="loader-mark" ref={markRef}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/sanka-logo.png" alt="SANKA" width={674} height={241} />
        <p className="loader-si" lang="si" aria-hidden="true">
          ස්නේහයේ නගරය
        </p>
      </div>
    </div>
  );
}
