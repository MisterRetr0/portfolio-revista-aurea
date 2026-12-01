"use client";

import { useEffect } from "react";

const WALK_ANIMS = new Set(["stepA", "stepB", "swingA", "swingB", "bob"]);

function splitLines(h: HTMLElement): HTMLElement[] {
  h.setAttribute("aria-label", (h.textContent ?? "").replace(/\s+/g, " ").trim());
  const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  const inners: HTMLElement[] = [];
  for (const t of texts) {
    const frag = document.createDocumentFragment();
    for (const part of (t.nodeValue ?? "").split(/(\s+)/)) {
      if (part === "") continue;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
        continue;
      }
      const mask = document.createElement("span");
      mask.className = "lm";
      mask.setAttribute("aria-hidden", "true");
      const inner = document.createElement("span");
      inner.className = "li";
      inner.textContent = part;
      mask.appendChild(inner);
      frag.appendChild(mask);
      inners.push(inner);
    }
    t.replaceWith(frag);
  }
  return inners;
}

/**
 * Movimiento: Lenis, ScrollTrigger y GSAP (se cargan en un chunk aparte tras la hidratación).
 * Con prefers-reduced-motion no se hace nada salvo mostrar los titulares.
 */
export function MotionRoot() {
  useEffect(() => {
    const root = document.documentElement;
    const lines = Array.from(document.querySelectorAll<HTMLElement>("[data-lines]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      lines.forEach((l) => l.setAttribute("data-split", ""));
      root.removeAttribute("data-iris");
      return;
    }

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);

        const lenis = new Lenis({ anchors: true });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        // Iris de apertura (una vez por sesión)
        let irisDone: Promise<void> = Promise.resolve();
        const hole = document.querySelector<SVGElement>("[data-iris-hole]");
        if (root.hasAttribute("data-iris") && hole) {
          irisDone = new Promise((resolve) => {
            gsap.fromTo(
              hole,
              { scale: 1, svgOrigin: "50 50" },
              {
                scale: 100,
                svgOrigin: "50 50",
                duration: 1.1,
                delay: 0.2,
                ease: "power2.in",
                onComplete: () => {
                  root.removeAttribute("data-iris");
                  try {
                    sessionStorage.setItem("aurea:iris", "1");
                  } catch {
                    /* sin almacenamiento */
                  }
                  resolve();
                },
              },
            );
          });
        }

        let velocity = 0;
        let scrollDir = 1;
        const onLenis = (l: { velocity: number }) => {
          velocity = Math.abs(l.velocity);
          if (l.velocity !== 0) scrollDir = l.velocity > 0 ? 1 : -1;
        };
        lenis.on("scroll", onLenis);

        const ctx = gsap.context(() => {
          // Titulares por líneas
          for (const h of lines) {
            const inners = splitLines(h);
            const tops = new Map<number, number>();
            inners.forEach((el) => {
              const top = Math.round((el.parentElement as HTMLElement).offsetTop);
              if (!tops.has(top)) tops.set(top, tops.size);
              el.dataset.l = String(tops.get(top));
            });
            gsap.set(inners, { yPercent: 115 });
            h.setAttribute("data-split", "");
            ScrollTrigger.create({
              trigger: h,
              start: "top 90%",
              once: true,
              onEnter: () => {
                void irisDone.then(() =>
                  gsap.to(inners, {
                    yPercent: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    delay: (_i: number, el: Element) => Number((el as HTMLElement).dataset.l ?? 0) * 0.055,
                  }),
                );
              },
            });
          }

          // Parallax ligero de las imágenes de proyecto
          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: -8 },
              {
                yPercent: 8,
                ease: "none",
                scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          });

          // Pasillo liminal: pin, avance hacia el punto de fuga, puerta que se abre
          const corridor = document.querySelector<HTMLElement>("[data-corridor]");
          if (corridor) {
            const world = corridor.querySelector<HTMLElement>("[data-world]");
            const walker = corridor.querySelector<HTMLElement>("[data-walker]");
            const leaf = corridor.querySelector<SVGElement>("[data-leaf]");
            const clip = corridor.querySelector<SVGElement>("[data-netclip]");
            const light = corridor.querySelector<SVGElement>("[data-meadow-light]");
            const caption = corridor.querySelector<HTMLElement>("[data-caption]");
            const mm = gsap.matchMedia();
            mm.add({ wide: "(min-width: 768px)", narrow: "(max-width: 767px)" }, (c) => {
              const wide = Boolean(c.conditions?.wide);
              const anims = walker
                ? walker.getAnimations({ subtree: true }).filter((a) => WALK_ANIMS.has((a as CSSAnimation).animationName))
                : [];
              anims.forEach((a) => a.pause());
              const tl = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  trigger: corridor,
                  start: "top top",
                  end: wide ? "+=250%" : "+=150%",
                  pin: true,
                  scrub: 0.6,
                  onUpdate: (self) => {
                    const walk = Math.min(self.progress / 0.7, 1) * 10 * 987;
                    anims.forEach((a) => {
                      a.currentTime = walk;
                    });
                  },
                },
              });
              if (world) tl.fromTo(world, { scale: 1, transformOrigin: "50% 50%" }, { scale: 9, ease: "power2.in", duration: 7 }, 0);
              if (walker) {
                tl.fromTo(walker, { yPercent: 0, scale: 1, opacity: 1, transformOrigin: "50% 100%" }, { yPercent: -150, scale: 0.12, duration: 6.2, ease: "power1.in" }, 0);
                tl.to(walker, { opacity: 0, duration: 0.8 }, 6.2);
              }
              if (leaf) tl.fromTo(leaf, { scaleX: 1, svgOrigin: "770 520" }, { scaleX: 0.28, svgOrigin: "770 520", duration: 2.2, ease: "power2.inOut" }, 7);
              if (light) tl.fromTo(light, { opacity: 0 }, { opacity: 1, duration: 2.2 }, 7);
              if (clip) tl.fromTo(clip, { scaleX: 0, svgOrigin: "830 520" }, { scaleX: 1, svgOrigin: "830 520", duration: 1.6, ease: "power2.out" }, 8);
              if (caption) tl.fromTo(caption, { opacity: 0 }, { opacity: 1, duration: 1 }, 8.2);
              tl.to({}, { duration: 0.6 }, 9.2);
              return () => anims.forEach((a) => a.play());
            });
          }

          // Marquesinas giradas: velocidad y dirección según el scroll
          const marquees = gsap.utils.toArray<HTMLElement>("[data-marquee]").map((el, i) => ({
            el: el.querySelector<HTMLElement>("[data-track]") as HTMLElement,
            dir: i % 2 === 0 ? -1 : 1,
            pos: 0,
          }));
          const marqueeTick = (_t: number, dt: number) => {
            const s = dt / 1000;
            for (const m of marquees) {
              if (!m.el) continue;
              m.pos += m.dir * scrollDir * (2.2 + velocity * 0.35) * s;
              if (m.pos <= -50) m.pos += 50;
              if (m.pos > 0) m.pos -= 50;
              gsap.set(m.el, { xPercent: m.pos });
            }
          };
          gsap.ticker.add(marqueeTick);

          // Lámparas: balanceo según la velocidad del scroll
          const lamps = gsap.utils.toArray<SVGElement>("[data-lamp]");
          const swayers = lamps.map((l) => {
            gsap.set(l, { svgOrigin: `${l.getAttribute("data-ox")} 0` });
            return gsap.quickTo(l, "rotation", { duration: 0.8, ease: "power2.out" });
          });
          lenis.on("scroll", (l: { velocity: number }) => {
            const r = Math.max(-3, Math.min(3, l.velocity * 0.12));
            swayers.forEach((q) => q(r));
          });

          return () => gsap.ticker.remove(marqueeTick);
        });

        ScrollTrigger.refresh();
        cleanup = () => {
          ctx.revert();
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
        if (disposed) cleanup();
      } catch {
        root.removeAttribute("data-iris");
        lines.forEach((l) => l.setAttribute("data-split", ""));
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return null;
}
