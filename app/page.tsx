import About from "./components/About";
import Contact from "./components/Contact";
import Editions from "./components/Editions";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import AnimationPauser from "./components/AnimationPauser";
import Highlights from "./components/Highlights";
import Nav from "./components/Nav";
import Voices from "./components/Voices";
import { editions } from "./content";

function Marquee() {
  // repeated so the row is always wider than the screen
  const items = [...editions, ...editions].map((e, i) => ({
    key: `${e.id}-${i}`,
    text: `Snehaye Nagaraya ${e.number}, ${e.city}`,
  }));
  const row = (hidden: boolean) => (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((i) => (
        <span key={i.key} className="marquee-item">
          {i.text}
          <span className="marquee-tag">Sold out</span>
          <span className="marquee-sep" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee" data-anim>
      {row(false)}
      {row(true)}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Loader />
      <AnimationPauser />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Editions />
        <Highlights />
        <Voices />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
