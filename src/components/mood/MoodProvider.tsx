"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Mood, MoodResponse, MoodSource } from "@/types";
import { isMood, localHour, localTimeZone, moodFromHour, MOOD_STORAGE_KEY } from "@/lib/mood";
import { track } from "@/lib/telemetry-client";

interface MoodContextValue {
  mood: Mood;
  /** Origen de la detección actual; "manual" si el visitante eligió con el dial. */
  source: MoodSource | "manual";
  city?: string;
  locating: boolean;
  locationError?: string;
  setManualMood: (m: Mood) => void;
  resetAuto: () => void;
  requestExactLocation: () => void;
}

const MoodContext = createContext<MoodContextValue | null>(null);

export function useMood(): MoodContextValue {
  const ctx = useContext(MoodContext);
  if (!ctx) throw new Error("useMood debe usarse dentro de <MoodProvider>");
  return ctx;
}

function applyMood(m: Mood): void {
  document.documentElement.setAttribute("data-mood", m);
}

function readStored(): Mood | null {
  try {
    const v = localStorage.getItem(MOOD_STORAGE_KEY);
    return isMood(v) ? v : null;
  } catch {
    return null;
  }
}

export function MoodProvider({ children }: { children: React.ReactNode }) {
  const [mood, setMood] = useState<Mood>("amber-day");
  const [source, setSource] = useState<MoodContextValue["source"]>("manual-default");
  const [city, setCity] = useState<string | undefined>();
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | undefined>();
  const manualRef = useRef(false);

  const commit = useCallback((m: Mood, s: MoodContextValue["source"], notify: boolean) => {
    setMood(m);
    setSource(s);
    applyMood(m);
    if (notify) track({ type: "mood_change", path: window.location.pathname, mood: m });
  }, []);

  const detect = useCallback(
    async (coords?: { lat: number; lon: number }) => {
      const hour = localHour();
      const params = new URLSearchParams({ tz: localTimeZone(), hour: String(hour) });
      if (coords) {
        params.set("lat", coords.lat.toFixed(2));
        params.set("lon", coords.lon.toFixed(2));
      }
      try {
        const res = await fetch(`/api/mood?${params.toString()}`);
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as MoodResponse;
        if (manualRef.current) return;
        setCity(data.city);
        commit(data.mood, data.source, true);
      } catch {
        if (!manualRef.current) commit(moodFromHour(hour), "time", false);
      }
    },
    [commit],
  );

  useEffect(() => {
    const stored = readStored();
    if (stored) {
      manualRef.current = true;
      commit(stored, "manual", false);
      return;
    }
    // Detección inmediata por hora local; luego se afina con /api/mood.
    commit(moodFromHour(localHour()), "time", false);
    void detect();
  }, [commit, detect]);

  const setManualMood = useCallback(
    (m: Mood) => {
      manualRef.current = true;
      try {
        localStorage.setItem(MOOD_STORAGE_KEY, m);
      } catch {
        /* sin almacenamiento */
      }
      commit(m, "manual", true);
    },
    [commit],
  );

  const resetAuto = useCallback(() => {
    manualRef.current = false;
    try {
      localStorage.removeItem(MOOD_STORAGE_KEY);
    } catch {
      /* sin almacenamiento */
    }
    commit(moodFromHour(localHour()), "time", false);
    void detect();
  }, [commit, detect]);

  const requestExactLocation = useCallback(() => {
    if (!("geolocation" in navigator)) {
      setLocationError("Tu navegador no ofrece geolocalización.");
      return;
    }
    setLocating(true);
    setLocationError(undefined);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        manualRef.current = false;
        try {
          localStorage.removeItem(MOOD_STORAGE_KEY);
        } catch {
          /* sin almacenamiento */
        }
        void detect({ lat: pos.coords.latitude, lon: pos.coords.longitude }).finally(() => setLocating(false));
      },
      () => {
        setLocating(false);
        setLocationError("No se pudo obtener la ubicación. Se mantiene el mood actual.");
      },
      { maximumAge: 600_000, timeout: 8000 },
    );
  }, [detect]);

  const value = useMemo<MoodContextValue>(
    () => ({ mood, source, city, locating, locationError, setManualMood, resetAuto, requestExactLocation }),
    [mood, source, city, locating, locationError, setManualMood, resetAuto, requestExactLocation],
  );

  return <MoodContext.Provider value={value}>{children}</MoodContext.Provider>;
}
