import styles from "./NetLines.module.css";

const LAYERS = [4, 5, 5, 4, 3] as const; // 21 nodos
const STEP = 21;

const nodes: { x: number; y: number }[] = [];
const starts: number[] = [];
LAYERS.forEach((n, li) => {
  starts.push(nodes.length);
  for (let k = 0; k < n; k++) {
    const wobble = ((k % 2) * 2 - 1) * (li % 2 ? 3 : -3);
    nodes.push({ x: 8 + li * STEP, y: Math.round((100 * (k + 1)) / (n + 1) + wobble) });
  }
});

const edges: [number, number][] = [];
for (let li = 0; li < LAYERS.length - 1; li++) {
  const a0 = LAYERS[li] as number;
  const b0 = LAYERS[li + 1] as number;
  for (let a = 0; a < a0; a++) {
    for (let b = 0; b < b0; b++) {
      if ((a + b + li) % 2 === 0 || Math.abs(a / (a0 - 1) - b / (b0 - 1)) < 0.4) {
        edges.push([(starts[li] as number) + a, (starts[li + 1] as number) + b]);
      }
    }
  }
}

/** Red de líneas fina, como grabado: SVG estático de 21 nodos, sin animación. */
export function NetLines({ className = "" }: { className?: string }) {
  return (
    <svg className={`${styles.net} ${className}`} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <g className={styles.lines}>
        {edges.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={nodes[a]!.x} y1={nodes[a]!.y} x2={nodes[b]!.x} y2={nodes[b]!.y} />
        ))}
      </g>
      <g className={styles.nodes}>
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r="1.1" />
        ))}
      </g>
    </svg>
  );
}
