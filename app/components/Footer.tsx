import Image from "next/image";
import Link from "next/link";
import { contact } from "../content";

export default function Footer() {
  return (
    <footer className="footer">
      <Image src="/images/sanka-logo.png" alt="SANKA, just for entertainment" width={674} height={241} className="footer-logo" />
      <div className="footer-meta">
        <p>Concerts, weddings and live event production across Sri Lanka.</p>
        <p>
          <Link href="/">Concerts</Link>
          <Link href="/services">Services</Link>
          {contact.facebookUrl.length > "https://www.facebook.com/".length && (
            <a href={contact.facebookUrl} target="_blank" rel="noopener">
              Facebook
            </a>
          )}
          <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener">
            WhatsApp
          </a>
          <a href={`mailto:${contact.email}`}>Email</a>
        </p>
        <p className="footer-small">
          © 2026 SANKA. Concert photography by Vidula Shishan and Asitha Rathnayake, Global Image. Portrait of
          Karunarathna Divulgane from{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Karunarathna_divulgane_official.jpg" target="_blank" rel="noopener">
            Wikimedia Commons
          </a>
          , CC BY-SA 4.0.
          T.M. Jayarathne portrait by Anuradha Ratnaweera, from{" "}
          <a href="https://commons.wikimedia.org/wiki/File:T._M._Jayaratna.jpg" target="_blank" rel="noopener">
            Wikimedia Commons
          </a>
          , CC BY-SA 2.0, cropped.
        </p>
      </div>
    </footer>
  );
}
