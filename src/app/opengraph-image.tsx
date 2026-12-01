import { ImageResponse } from "next/og";

export const alt = "Camilo Jiménez Loaiza · Revista Áurea (camilojimenez.dev)";
export const size = { width: 1200, height: 742 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F6EBD9",
          color: "#24150E",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8, display: "flex" }}>REVISTA ÁUREA · Nº 01</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 110, fontWeight: 700, lineHeight: 1 }}>Camilo Jiménez Loaiza</div>
          <div style={{ fontSize: 40, marginTop: 24, color: "#7B4A2D" }}>
            Ingeniero de Sistemas · Proyectos · Datos · Software · Automatización
          </div>
        </div>
        <div style={{ fontSize: 28, display: "flex" }}>camilojimenez.dev</div>
      </div>
    ),
    size,
  );
}
