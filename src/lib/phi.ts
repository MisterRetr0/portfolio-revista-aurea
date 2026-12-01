/** Proporción áurea y utilidades de la cuadrícula φ. */
export const PHI = 1.618;
export const MAJOR = 0.618;
export const MINOR = 0.382;

/** Divide `n` en [parte mayor, parte menor] según φ. */
export function phiSplit(n: number): [number, number] {
  const major = n * MAJOR;
  return [major, n - major];
}

/** Las cuatro intersecciones de la cuadrícula φ de un rectángulo w × h. */
export function phiPoints(w: number, h: number): { x: number; y: number }[] {
  const xs = [w * MINOR, w * MAJOR];
  const ys = [h * MINOR, h * MAJOR];
  return ys.flatMap((y) => xs.map((x) => ({ x, y })));
}
