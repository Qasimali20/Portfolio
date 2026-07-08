"use client";
import { useEffect, useRef } from "react";

/** Animated plexus network: glowing blue nodes joined by fading lines,
 *  over faint drifting polygon shards, on a deep-navy field. */
export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId: number;
    type P = { x: number; y: number; vx: number; vy: number; r: number };
    type Shard = { x: number; y: number; size: number; rot: number; vr: number; vx: number; vy: number; sides: number };
    let particles: P[] = [];
    let shards: Shard[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const init = () => {
      particles = [];
      const count = Math.min(Math.floor((canvas.width * canvas.height) / 11000), 130);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.4 + 0.8,
        });
      }
      shards = [];
      for (let i = 0; i < 14; i++) {
        shards.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 90 + 40,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.0015,
          vx: (Math.random() - 0.5) * 0.08,
          vy: (Math.random() - 0.5) * 0.08,
          sides: 3 + Math.floor(Math.random() * 2),
        });
      }
    };

    const drawShard = (s: Shard) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.beginPath();
      for (let i = 0; i <= s.sides; i++) {
        const a = (i / s.sides) * Math.PI * 2;
        const px = Math.cos(a) * s.size;
        const py = Math.sin(a) * s.size;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.fillStyle = "rgba(20, 22, 55, 0.35)";
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background polygon shards
      shards.forEach((s) => {
        s.x += s.vx; s.y += s.vy; s.rot += s.vr;
        if (s.x < -150) s.x = canvas.width + 150;
        if (s.x > canvas.width + 150) s.x = -150;
        if (s.y < -150) s.y = canvas.height + 150;
        if (s.y > canvas.height + 150) s.y = -150;
        drawShard(s);
      });

      // Nodes with glow
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(96, 165, 250, 0.9)";
        ctx.shadowColor = "rgba(96, 165, 250, 0.9)";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Connective lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.lineWidth = (1 - dist / 140) * 0.9;
            ctx.strokeStyle = `rgba(80, 130, 255, ${0.28 * (1 - dist / 140)})`;
            ctx.stroke();
          }
        }
      }
      if (!reduceMotion) animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none bg-[#04040f]" />;
}
