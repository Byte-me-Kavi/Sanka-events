import type { Metadata } from "next";
import AnimationPauser from "../components/AnimationPauser";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import Services from "../components/Services";

export const metadata: Metadata = {
  title: "Services | SANKA weddings, events, stage, sound and lighting",
  description:
    "The crew behind Snehaye Nagaraya, for your wedding, concert or corporate event: event and wedding management, stage, sound, lighting, live bands and LED walls.",
};

export default function ServicesPage() {
  return (
    <>
      <AnimationPauser />
      <Nav page="services" />
      <main className="page-services">
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
