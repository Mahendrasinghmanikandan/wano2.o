"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const whatsappMessage = [
  "Hello, I am interested in a project with Wano Projects.",
  "",
  "Name: eg: (John Doe)",
  "Email: eg: (john.doe@example.com)",
  "Working Mobile: eg: (9876543210)",
  "City: eg: (Chennai)",
  "Service: eg: (Building Construction)",
  "Message: eg: (i'm looking to build a house with 3 bedrooms and 2 bathrooms)",
].join("\n");

const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-5 z-40 flex flex-col items-end gap-3 sm:right-6">
      {showTop ? (
        <button
          type="button"
          aria-label="Go to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex h-11 w-11 items-center justify-center border border-line bg-surface text-foreground shadow-lg transition hover:border-accent/50 hover:text-accent"
        >
          <ArrowUpIcon />
        </button>
      ) : null}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center bg-[#25D366] text-white shadow-lg transition hover:bg-[#1ebe5d]"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}

function ArrowUpIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" aria-hidden>
      <path d="M6 14l6-6 6 6" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
      <path d="M12.04 3C7.31 3 3.48 6.82 3.48 11.54c0 1.5.4 2.96 1.15 4.24L3 21l5.36-1.4a8.6 8.6 0 0 0 3.68.82h.01c4.73 0 8.56-3.82 8.56-8.54C20.6 6.82 16.77 3 12.04 3zm4.99 12.12c-.21.59-1.22 1.08-1.7 1.15-.43.06-.98.09-1.58-.1-.36-.11-.83-.27-1.43-.53-2.52-1.09-4.16-3.63-4.28-3.8-.12-.17-1.02-1.36-1.02-2.59 0-1.23.65-1.84.88-2.09.23-.25.5-.31.67-.31h.48c.15 0 .36-.06.56.43.21.5.71 1.73.77 1.86.06.12.1.27.02.44-.08.17-.12.27-.23.42-.12.14-.25.32-.35.43-.12.12-.24.24-.1.47.13.23.6.99 1.29 1.6.89.79 1.64 1.04 1.87 1.16.23.12.37.1.5-.06.14-.17.58-.67.73-.9.15-.23.31-.19.52-.11.21.08 1.34.63 1.57.75.23.12.38.17.44.27.06.1.06.58-.15 1.17z" />
    </svg>
  );
}
