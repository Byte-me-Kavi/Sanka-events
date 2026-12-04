"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { nightsInWords } from "../content";
import City from "./City";
import HeroSpotlight from "./HeroSpotlight";

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = hero.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      el.style.setProperty("--mx", cur.x.toFixed(3));
      el.style.setProperty("--my", cur.y.toFixed(3));
      if (Math.abs(target.x - cur.x) > 0.001 || Math.abs(target.y - cur.y) > 0.001) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="hero" id="top" ref={hero} data-anim>
      <div className="hero-sky" aria-hidden="true">
        <span className="hero-stars" />
        <span className="hero-moon" />
      </div>

      <City mode="hero" className="hero-city" />

      <HeroSpotlight />

      <div className="hero-inner">
        <p className="hero-kicker">
          <Image src="/images/sanka-logo.png" alt="SANKA" width={674} height={241} className="hero-kicker-logo" preload />
          <span>presents</span>
        </p>

        <h1 className="hero-title">
          <span className="hero-title-si" lang="si">
            ස්නේහයේ නගරය
          </span>
          <span className="hero-title-en">
            Snehaye Nagaraya, <em>the City of Love</em>
          </span>
        </h1>

        <p className="hero-lede">{nightsInWords} sold-out nights in Kandy and Colombo with the legends of Sinhala love songs.</p>

        <div className="hero-actions">
          <a className="btn btn--gold btn--lg" href="#city">
            Walk the city
          </a>
          <a className="btn btn--ghost btn--lg" href="#highlights">
            Watch highlights
          </a>
        </div>
      </div>
    </section>
  );
}
