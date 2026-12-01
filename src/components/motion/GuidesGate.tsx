"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const GuidesOverlay = dynamic(() => import("./GuidesOverlay").then((m) => m.GuidesOverlay), { ssr: false });

/** Carga la capa de guías solo con ?guias=1 (no pesa si no se usa). */
export function GuidesGate() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(new URLSearchParams(window.location.search).get("guias") === "1");
  }, []);
  return on ? <GuidesOverlay /> : null;
}
