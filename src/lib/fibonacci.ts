export const PHI = 1.618;
export const FIB = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89] as const;
export const DURATIONS_MS = [89, 144, 233, 377, 610, 987] as const;
export const STAGGER_MS = [55, 89] as const;

/** Porcentajes de la división áurea. */
export const GOLDEN_MAJOR = 61.8;
export const GOLDEN_MINOR = 38.2;

/** Devuelve el n-ésimo número de Fibonacci (1, 1, 2, 3, 5 …). */
export function fib(n: number): number {
  let a = 1;
  let b = 1;
  for (let i = 2; i < n; i++) [a, b] = [b, a + b];
  return n <= 0 ? 0 : b;
}

/** Escala tipográfica áurea: 16px × φ^n (en rem). */
export function phiScale(step: number): number {
  return Math.pow(PHI, step);
}
