"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    google?: { maps?: unknown };
    initMap?: () => void;
  }
}

export default function RawHtmlPage({ html }: { html: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hostRef.current) return;

    const scripts = Array.from(hostRef.current.querySelectorAll("script"));
    scripts.forEach((oldScript) => {
      if (oldScript.src) {
        oldScript.remove();
        return;
      }
      const replacement = document.createElement("script");
      Array.from(oldScript.attributes).forEach((attribute) => {
        replacement.setAttribute(attribute.name, attribute.value);
      });
      replacement.text = oldScript.textContent;
      oldScript.replaceWith(replacement);
    });

    if (hostRef.current.querySelector("#map")) {
      const startMap = () => {
        const initialize = () => {
          if (typeof window.initMap === "function") window.initMap();
        };
        initialize();
      };

      if (window.google?.maps) {
        startMap();
        return;
      }

      const existing = document.querySelector<HTMLScriptElement>(
        'script[data-dallas-google-maps="true"]',
      );
      if (existing) {
        existing.addEventListener("load", startMap, { once: true });
        return;
      }

      const googleScript = document.createElement("script");
      googleScript.dataset.dallasGoogleMaps = "true";
      googleScript.src =
        "https://maps.googleapis.com/maps/api/js?key=AIzaSyDyUx1fxVWnjA2yBETIkhieNM5k84r8Udg&callback=initMap";
      document.head.appendChild(googleScript);
    }
  }, [html]);

  return (
    <div
      ref={hostRef}
      dangerouslySetInnerHTML={{ __html: html }}
      suppressHydrationWarning
    />
  );
}
