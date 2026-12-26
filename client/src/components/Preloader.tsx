import { useEffect, useRef, useState } from "react";
import "./Preloader.css";

export default function Preloader() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || location.hash) return;
    setActive(true);
    const end = window.setTimeout(() => setActive(false), 2870);
    return () => window.clearTimeout(end);
  }, []);

  useEffect(() => {
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    if (!surface || !ctx || !active) return;

    let frame = 0;
    let stopped = false;
    const logo = new Image();
    logo.src = "/images/logo.png";
    void logo.decode().then(() => {
      if (stopped) return;
      const sample = document.createElement("canvas");
      const width = 96;
      const height = Math.round(width * logo.naturalHeight / logo.naturalWidth);
      sample.width = width;
      sample.height = height;
      const map = sample.getContext("2d");
      if (!map) return;
      map.drawImage(logo, 0, 0, width, height);
      const { data } = map.getImageData(0, 0, width, height);
      const particles: { x: number; y: number; angle: number; radius: number; delay: number; color: string }[] = [];
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
        if (a < 100 || Math.min(r, g, b) > 228) continue;
        const pixel = i / 4;
        particles.push({
          x: (pixel % width + 0.5) / width - 0.5,
          y: (Math.floor(pixel / width) + 0.5 - height / 2) / width,
          angle: pixel * 2.399963,
          radius: 0.25 + (pixel % 37) / 65,
          delay: (pixel % 23) / 125,
          color: `rgb(${r * .64 + 92},${g * .64 + 92},${b * .64 + 92})`,
        });
      }
      const density = Math.min(devicePixelRatio, 2);
      const size = surface.clientWidth;
      surface.width = surface.height = Math.round(size * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
      const start = performance.now();
      const draw = (now: number) => {
        const t = (now - start) / 1000;
        ctx.clearRect(0, 0, size, size);
        for (const p of particles) {
          const progress = Math.max(0, Math.min(1, (t - p.delay) / 1.62));
          const remaining = Math.pow(1 - progress, 2.5);
          const angle = p.angle + remaining * 4.5;
          const x = size * (.5 + p.x * .82 + Math.cos(angle) * p.radius * remaining);
          const y = size * (.5 + p.y * .82 + Math.sin(angle) * p.radius * remaining);
          const dot = size / width * (.38 + progress * .46);
          ctx.globalAlpha = Math.min(1, t * 4) * (.5 + progress * .5);
          ctx.fillStyle = p.color;
          ctx.fillRect(x - dot / 2, y - dot / 2, dot, dot);
        }
        if (t < 1.85) frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    }).catch(() => {
      if (!stopped) setActive(false);
    });
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
    };
  }, [active]);

  return active ? (
    <div className="matriz-intro fixed inset-0 z-[100]" aria-hidden="true">
      <div className="matriz-intro-stage"><canvas ref={canvas} /></div>
      <div className="matriz-intro-progress" />
    </div>
  ) : null;
}
