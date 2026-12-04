"use client";

import { useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { cutout, voices } from "../content";
import HoverColor from "./HoverColor";

// Two rows of 4 and a row of 3: 11 tiles on a 12-column grid, no empty cells.
const span = (i: number) => (i < 8 ? "tile--3" : "tile--4");

export default function Voices() {
  const grid = useRef<HTMLUListElement>(null);
  const seen = useInView(grid, { once: true, amount: 0.15 });

  // phones can't hover: whichever row crosses the middle of the screen gets the stage light
  useEffect(() => {
    const ul = grid.current;
    if (!ul || !window.matchMedia("(max-width: 820px)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) en.target.classList.toggle("is-lit", en.isIntersecting);
      },
      { rootMargin: "-38% 0px -38% 0px" },
    );
    ul.querySelectorAll(".tile").forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <section className="voices" id="voices" aria-labelledby="voices-title">
      <header className="section-head">
        <h2 id="voices-title">The voices of the city</h2>
        <p>
          {voices.length} artists have sung at Snehaye Nagaraya, from the legends who defined Sinhala romantic song to
          the voices carrying it forward.
        </p>
      </header>

      <ul className={`tiles${seen ? " is-on" : ""}`} ref={grid}>
        {voices.map((v, i) => (
          <li key={v.name} className={`tile ${span(i)}`} style={{ "--i": i } as React.CSSProperties}>
            <div className="tile-stage" aria-hidden="true">
              <span className="tile-beam" />
              <Image src={cutout(v.cut)} alt="" fill unoptimized className="tile-bw" />
              <HoverColor src={cutout(v.cut, "color")} className="tile-color" within=".tile" />
            </div>
            <div className="tile-info">
              <h3>{v.name}</h3>
              <p>{v.known}</p>
              <p className="tile-eds" aria-label={`Sang at Snehaye Nagaraya ${v.editions.join(" and ")}`}>
                {v.editions.map((ed) => (
                  <span key={ed}>{ed}</span>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
