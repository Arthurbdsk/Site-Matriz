import { useEffect, useRef, useState } from "react";
import "./Preloader.css";

const nodes = Array.from({ length: 180 }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 180;
  const radius = Math.sqrt(1 - y * y);
  const angle = i * Math.PI * (3 - Math.sqrt(5));
  return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
});

const links = nodes.flatMap((a, i) =>
  nodes.slice(i + 1).flatMap((b, j) =>
    Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 0.32 ? [[i, i + j + 1]] : [],
  ),
);

export default function Preloader() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || location.hash) return;
    setActive(true);
    const end = window.setTimeout(() => setActive(false), 2870);
    return () => window.clearTimeout(end);
  }, []);

  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!active || !element || !ctx) return;

    let frame = 0;
    let size = 0;
    const resize = () => {
      size = element.clientWidth;
      const density = Math.min(devicePixelRatio, 2);
      element.width = element.height = Math.round(size * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const start = performance.now();
    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const assembly = 1 - Math.pow(1 - Math.min(t / 1.12, 1), 3);
      const angle = t * 0.95;
      const points = nodes.map((p, i) => {
        const spread = 1 + (1 - assembly) * (0.8 + (i % 11) / 8);
        const depth = p.z * Math.cos(angle) - p.x * Math.sin(angle);
        const x = p.x * Math.cos(angle) + p.z * Math.sin(angle);
        const perspective = 1 / (1 - depth * 0.24);
        const scale = size * 0.32 * perspective * spread;
        return { x: size / 2 + x * scale, y: size / 2 + (p.y * 0.94 + depth * 0.22) * scale, depth };
      });

      ctx.clearRect(0, 0, size, size);
      for (const [i, j] of links) {
        if (assembly < (i % 17) / 20) continue;
        const a = points[i];
        const b = points[j];
        const pulse = Math.pow(Math.max(0, Math.cos(t * 6 - a.depth * 4 - i * 0.08)), 7);
        ctx.strokeStyle = `rgba(105, 231, 197, ${(0.05 + (a.depth + 1) * 0.09 + pulse * 0.45) * assembly})`;
        ctx.lineWidth = 0.7 + pulse;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      points.forEach((p, i) => {
        ctx.fillStyle = i % 13 === 0 ? "#ffad70" : i % 3 === 0 ? "#8aaaff" : "#b9ffeb";
        ctx.globalAlpha = assembly * (0.35 + (p.depth + 1) * 0.31);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1 + (p.depth + 1) * 0.85, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (t < 2.85) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return active ? (
    <div className="matriz-intro fixed inset-0 z-[100]" aria-hidden="true">
      <div className="matriz-intro-stage">
        <canvas ref={canvas} />
        <div className="matriz-intro-orbit" />
        <img src="/images/logo-transparente.png" alt="" />
      </div>
      <div className="matriz-intro-progress" />
    </div>
  ) : null;
}
