"use client";

import { useEffect, useRef } from "react";
import { subscribeRaf } from "@/lib/raf";
import styles from "./AmbientCanvas.module.css";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

function isLowPower(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
}

/** Sinapsis: ≤ 34 nodos con líneas. Un único bucle rAF compartido (lib/raf). */
export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const low = isLowPower();
    const count = low ? 13 : 34;
    const maxFps = low ? 30 : undefined;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w = 1;
    let h = 1;
    let color = "#7B4A2D";
    let color2 = "#E09A2B";
    const nodes: Node[] = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00002,
      vy: (Math.random() - 0.5) * 0.00002,
    }));

    function readColors() {
      const cs = getComputedStyle(document.documentElement);
      color = cs.getPropertyValue("--accent-text").trim() || color;
      color2 = cs.getPropertyValue("--accent").trim() || color2;
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h);
      const reach = Math.min(w, h) * 0.28;
      const reach2 = reach * reach;
      const near: number[] = [];
      const far: number[] = [];
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]!;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]!;
          const dx = (a.x - b.x) * w;
          const dy = (a.y - b.y) * h;
          const d2 = dx * dx + dy * dy;
          if (d2 < reach2) {
            (d2 < reach2 * 0.4 ? near : far).push(a.x * w, a.y * h, b.x * w, b.y * h);
          }
        }
      }
      ctx!.lineWidth = 1;
      ctx!.strokeStyle = color;
      for (const [arr, alpha] of [
        [far, 0.14],
        [near, 0.3],
      ] as const) {
        ctx!.globalAlpha = alpha;
        ctx!.beginPath();
        for (let k = 0; k < arr.length; k += 4) {
          ctx!.moveTo(arr[k]!, arr[k + 1]!);
          ctx!.lineTo(arr[k + 2]!, arr[k + 3]!);
        }
        ctx!.stroke();
      }
      ctx!.globalAlpha = 0.65;
      ctx!.fillStyle = color2;
      ctx!.beginPath();
      for (const n of nodes) {
        ctx!.moveTo(n.x * w + 2.5, n.y * h);
        ctx!.arc(n.x * w, n.y * h, 2.5, 0, Math.PI * 2);
      }
      ctx!.fill();
      ctx!.globalAlpha = 1;
    }

    resize();
    readColors();
    draw();

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    const mo = new MutationObserver(() => {
      readColors();
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mood"] });

    if (reduced) {
      return () => {
        ro.disconnect();
        mo.disconnect();
      };
    }

    const handle = subscribeRaf(
      (dt) => {
        for (const n of nodes) {
          n.x += n.vx * dt;
          n.y += n.vy * dt;
          if (n.x < 0 || n.x > 1) n.vx *= -1;
          if (n.y < 0 || n.y > 1) n.vy *= -1;
        }
        draw();
      },
      { maxFps },
    );
    const io = new IntersectionObserver(([entry]) => handle.setActive(Boolean(entry?.isIntersecting)));
    io.observe(canvas);

    return () => {
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      handle.unsubscribe();
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
