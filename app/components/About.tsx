import Link from "next/link";
import { editions, voices } from "../content";

// Company introduction. Every figure is counted from content.ts so it can't drift from the rest of the site.
export default function About() {
  const cities = new Set(editions.map((e) => e.city)).size;
  const facts = [
    { n: editions.length, label: "sold-out nights" },
    { n: cities, label: "cities, Kandy and Colombo" },
    { n: voices.length, label: "voices on our stages" },
  ];
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <h2 id="about-title">The crew behind Snehaye Nagaraya</h2>
        <p className="about-lede">
          SANKA is an event-management company in Sri Lanka. Our name is on Snehaye Nagaraya, the concert series that
          has filled auditoriums in Kandy and Colombo with the voices of Sinhala song.
        </p>
        <p>
          The same team plans weddings, concerts, corporate nights and private celebrations, and supplies the stage,
          sound, lighting, live bands and LED walls to run them. One crew from first call to last song, so the host
          deals with one team instead of five.
        </p>
        <Link href="/services" className="about-link">
          See what we can plan for you
        </Link>
      </div>
      <div className="about-side">
        <dl className="about-facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.n}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
        <div className="about-values">
          <div>
            <h3>Our mission</h3>
            <p>To plan events that feel personal and run without a hitch, so hosts can enjoy their own night.</p>
          </div>
          <div>
            <h3>Our vision</h3>
            <p>To be the team Sri Lanka calls first for live music and celebrations: full houses and calm backstages.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
