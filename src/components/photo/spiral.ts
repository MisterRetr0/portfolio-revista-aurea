/** Espiral áurea en un rectángulo de 1618 × 1000 y sus cuadrados. El "ojo" queda cerca de (1146, 618). */
export const SPIRAL_PATH =
  "M0 1000 A1000 1000 0 0 1 1000 0 A618 618 0 0 1 1618 618 A382 382 0 0 1 1236 1000 A236 236 0 0 1 1000 764 A146 146 0 0 1 1146 618";

/** [x, y, ancho, alto] de los cuadrados sucesivos. */
export const SPIRAL_RECTS: [number, number, number, number][] = [
  [0, 0, 1000, 1000],
  [1000, 0, 618, 618],
  [1236, 618, 382, 382],
  [1000, 764, 236, 236],
  [1000, 618, 146, 146],
];

/** Ojo de la espiral, en % del marco, para cada rotación (0 base, 1 espejo H, 2 espejo V, 3 ambos). */
export const SPIRAL_EYE = [
  { x: (1146 / 1618) * 100, y: 61.8 },
  { x: 100 - (1146 / 1618) * 100, y: 61.8 },
  { x: (1146 / 1618) * 100, y: 38.2 },
  { x: 100 - (1146 / 1618) * 100, y: 38.2 },
] as const;

/** Transformación SVG de cada rotación sobre un marco de 1618 × 1000. */
export const SPIRAL_TRANSFORM = [
  undefined,
  "translate(1618 0) scale(-1 1)",
  "translate(0 1000) scale(1 -1)",
  "translate(1618 1000) scale(-1 -1)",
] as const;
