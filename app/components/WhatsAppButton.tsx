"use client";

import { usePathname } from "next/navigation";
import { contact } from "../content";

// A floating chat button on every public page; the hidden admin area doesn't get one
export default function WhatsAppButton() {
  const path = usePathname();
  if (path?.startsWith("/admin")) return null;
  const text = encodeURIComponent("Hi SANKA, I'd like to plan an event with you.");
  return (
    <a
      className="wa-float"
      href={`https://wa.me/${contact.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SANKA on WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12.04 2a9.9 9.9 0 0 0-8.46 15.03L2 22l5.1-1.34A9.93 9.93 0 1 0 12.04 2Zm0 1.8a8.13 8.13 0 1 1-4.15 15.14l-.3-.18-3.02.8.8-2.94-.2-.31A8.13 8.13 0 0 1 12.04 3.8Zm-3.2 4.2c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.88 4.45 3.92 2.2.87 2.65.7 3.13.65.48-.04 1.55-.63 1.77-1.24.22-.61.22-1.14.15-1.24-.06-.11-.24-.17-.5-.3-.26-.13-1.55-.77-1.8-.86-.24-.09-.41-.13-.59.13-.17.26-.68.86-.83 1.03-.15.18-.3.2-.57.07-.26-.13-1.1-.4-2.1-1.3-.77-.69-1.3-1.55-1.45-1.81-.15-.26-.02-.4.12-.53.12-.12.26-.3.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.58-1.4-.8-1.92-.2-.5-.42-.43-.58-.44h-.5Z"
        />
      </svg>
    </a>
  );
}
