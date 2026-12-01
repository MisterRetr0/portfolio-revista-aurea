"use client";

import { useEffect } from "react";
import { flushTelemetry, track } from "@/lib/telemetry-client";
import { useMood } from "@/components/mood/MoodProvider";

/** Vistas, secciones vistas y tiempo de permanencia. Sin cookies; respeta Do Not Track. */
export function TelemetryRoot() {
  const { mood } = useMood();

  useEffect(() => {
    track({ type: "view", path: window.location.pathname, mood });
    // Solo una vista por carga: el mood inicial basta.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const seen = new Set<string>();
    const sections = document.querySelectorAll<HTMLElement>("[data-section]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).dataset.section;
          if (e.isIntersecting && id && !seen.has(id)) {
            seen.add(id);
            track({ type: "section", path: window.location.pathname, section: id });
          }
        }
      },
      { threshold: 0.4 },
    );
    sections.forEach((s) => io.observe(s));

    let visibleSince = document.hidden ? 0 : performance.now();
    let total = 0;
    const onVis = () => {
      if (document.hidden) {
        if (visibleSince) total += performance.now() - visibleSince;
        visibleSince = 0;
        if (total > 0) {
          track({ type: "dwell", path: window.location.pathname, ms: Math.round(total) });
          total = 0;
        }
        flushTelemetry();
      } else {
        visibleSince = performance.now();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return null;
}
