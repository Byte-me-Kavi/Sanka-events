"use client";

import Image from "next/image";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";

type NavLink = { href: string; label: string };

// Concert sections live on the home page; services have their own page.
const homeLinks: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#city", label: "The city" },
  { href: "#highlights", label: "Highlights" },
  { href: "#voices", label: "Voices" },
  { href: "/services", label: "Services" },
];
const servicesLinks: NavLink[] = [
  { href: "/#about", label: "About" },
  { href: "/#city", label: "Concerts" },
  { href: "/#voices", label: "Voices" },
  { href: "/services", label: "Services" },
];

function NavA({ l, className, ...rest }: { l: NavLink; className?: string } & React.HTMLAttributes<HTMLAnchorElement>) {
  return l.href.startsWith("#") ? (
    <a href={l.href} className={className} {...rest}>
      {l.label}
    </a>
  ) : (
    <Link href={l.href} className={className} {...rest}>
      {l.label}
    </Link>
  );
}

export default function Nav({ page = "home" }: { page?: "home" | "services" | "other" }) {
  const links = page === "home" ? homeLinks : servicesLinks;
  const current = page === "services" ? "/services" : "";
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const last = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > last && y > 400);
  });

  useEffect(() => {
    const sections = [...links.map((l) => l.href), "#contact"]
      .filter((h) => h.startsWith("#"))
      .map((h) => document.getElementById(h.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [links]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`nav${solid ? " is-solid" : ""}${hidden && !open ? " is-hidden" : ""}`}>
        <Link href={page === "home" ? "#top" : "/"} className="nav-logo" aria-label="SANKA, home">
          <Image src="/images/sanka-logo.png" alt="SANKA, just for entertainment" width={674} height={241} preload />
        </Link>
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => {
            const on = active === l.href.slice(1) || l.href === current;
            return <NavA key={l.href} l={l} className={on ? "is-active" : undefined} aria-current={on ? "true" : undefined} />;
          })}
        </nav>
        <a href={page === "other" ? "/#contact" : "#contact"} className="btn btn--gold nav-cta">
          Book SANKA
        </a>
        <button
          className={`nav-burger${open ? " is-open" : ""}`}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </header>

      <div id="menu" className={`menu${open ? " is-open" : ""}`} inert={!open}>
        <nav aria-label="Menu">
          {[...links, { href: page === "other" ? "/#contact" : "#contact", label: "Book SANKA" }].map((l, i) => (
            <NavA key={l.href} l={l} style={{ "--i": i } as React.CSSProperties} onClick={() => setOpen(false)} />
          ))}
        </nav>
      </div>

      {page === "home" && (
        <aside className="rail" aria-hidden="true">
          {[...links.filter((l) => l.href.startsWith("#")), { href: "#contact", label: "Contact" }].map((l) => (
            <a key={l.href} href={l.href} tabIndex={-1} className={active === l.href.slice(1) ? "is-active" : undefined}>
              <span>{l.label}</span>
            </a>
          ))}
        </aside>
      )}
    </>
  );
}
