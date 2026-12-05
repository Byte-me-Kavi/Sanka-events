import type { Metadata } from "next";
import Link from "next/link";
import Footer from "./components/Footer";
import Nav from "./components/Nav";

export const metadata: Metadata = { title: "Page not found | SANKA", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Nav page="other" />
      <main className="notfound">
        <p className="notfound-code">404</p>
        <h1>This page isn&apos;t on the programme.</h1>
        <p>The link may be old or mistyped. Head back to the concerts or see what SANKA can plan for you.</p>
        <div className="notfound-actions">
          <Link href="/" className="btn btn--gold">
            Back to the concerts
          </Link>
          <Link href="/services" className="btn btn--ghost">
            Our services
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
