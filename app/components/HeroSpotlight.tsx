"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cutout, voices } from "../content";

// One artist at a time, lit by stage lights from above. The portrait fades into the skyline
// instead of covering it; when the artist changes the lights flare onto the next one. A row of faces picks the artist;
// the gold ring around the current face is the timer, so hovering or scrolling away pauses it.

const HOLD_MS = 5200;

const listEditions = (eds: string[]) =>
  eds.length < 2 ? eds.join("") : `${eds.slice(0, -1).join(", ")} and ${eds[eds.length - 1]}`;

export default function HeroSpotlight() {
  const root = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [auto, setAuto] = useState(false); // off until the intro has played, and never with reduced motion
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setAuto(true);
    if (document.documentElement.dataset.introDone) start();
    window.addEventListener("sanka:intro-done", start);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.2 });
    if (root.current) io.observe(root.current);
    return () => {
      window.removeEventListener("sanka:intro-done", start);
      io.disconnect();
    };
  }, []);

  // warm the next portrait so the change is instant
  useEffect(() => {
    const next = new window.Image();
    next.src = cutout(voices[(cur + 1) % voices.length].cut, "color");
  }, [cur]);

  const show = (i: number) => {
    if (i === cur) return;
    setPrev(cur);
    setCur(i);
  };

  const v = voices[cur];
  const p = prev !== null ? voices[prev] : null;

  return (
    <div className={`spot${auto && onScreen ? "" : " is-paused"}`} ref={root}>
      <div className="spot-lights" aria-hidden="true" key={`lights-${cur}`}>
        <span />
        <span />
        <span />
      </div>
      <span className="spot-pool" aria-hidden="true" />

      <div className="spot-figure">
        {p && (
          <Image
            key={`out-${p.cut}`}
            src={cutout(p.cut, "color")}
            alt=""
            fill
            unoptimized
            className="spot-img is-out"
            onAnimationEnd={() => setPrev(null)}
          />
        )}
        <Image
          key={v.cut}
          src={cutout(v.cut, "color")}
          alt={v.name}
          fill
          unoptimized
          preload={cur === 0 && prev === null}
          className="spot-img is-in"
        />
      </div>

      <div className="spot-caption">
        <p className="spot-name" key={v.cut}>
          <a href="#voices">{v.name}</a>
          <span>{v.known}</span>
          <small>Sang at Snehaye Nagaraya {listEditions(v.editions)}</small>
        </p>

        <div className="spot-roster" role="group" aria-label="Choose an artist">
          {voices.map((a, i) => (
            <button
              key={a.cut}
              type="button"
              aria-pressed={i === cur}
              aria-label={a.name}
              title={a.name}
              onClick={() => show(i)}
              className="spot-face"
            >
              <Image src={cutout(a.cut, i === cur ? "color" : "bw", "thumb")} alt="" fill unoptimized />
              {i === cur && auto && (
                <svg className="spot-timer" viewBox="0 0 48 48" aria-hidden="true">
                  <circle
                    cx="24"
                    cy="24"
                    r="22.5"
                    pathLength={100}
                    style={{ animationDuration: `${HOLD_MS}ms` }}
                    onAnimationEnd={() => show((cur + 1) % voices.length)}
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
