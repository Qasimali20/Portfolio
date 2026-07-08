"use client";
import { useEffect, useRef } from "react";

/**
 * Animated constellation background.
 *
 * Blue glowing nodes drift slowly over a deep-navy field. Each node is wired
 * ONCE to a fixed, random small number of other nodes (1–3), chosen RANDOMLY
 * from nearby candidates — NOT its nearest neighbours. Those links are kept for
 * the life of the component, so they read as small, stable constellations that
 * gently stretch and deform as the nodes move. Every line's opacity fades with
 * distance, so nothing gets bright enough to pull at your peripheral vision.
 * Faint low-poly shards sit behind everything for subtle depth.
 *
 * Everything you'd want to tweak lives in CONFIG below.
 */

// ---- Tunables ---------------------------------------------------------------
const CONFIG = {
  // Field
  bg: "#04040f",             // page background
  density: 13000,            // area (px²) per node — LOWER = more nodes
  maxNodes: 120,             // hard cap on node count
  speed: 0.28,               // node drift speed (px/frame) — lower = calmer

  // Links (the "constellation" wiring)
  minLinks: 1,               // fewest links a node seeds
  maxLinks: 3,               // most links a node seeds
  candidateRadius: 250,      // links are drawn from nodes within this radius (chosen at random)
  linkFadeDist: 340,         // a link fully fades once its endpoints drift this far apart
  linkAlpha: 0.38,           // peak line opacity — raise further for even punchier lines
  linkWidth: 0.9,            // peak line width
  linkColor: "96, 165, 250", // rgb of the lines

  // Nodes
  nodeColor: "96, 165, 250", // rgb of the dots
  nodeAlpha: 0.85,           // peak dot opacity
  nodeMinR: 1.5,
  nodeMaxR: 3.5,
  nodeGlow: 11,              // shadow blur (soft halo) around each dot

  // Background shards
  shardCount: 14,
  shardColor: "20, 22, 55",  // rgb of the faint polygons
  shardAlpha: 0.32,
};
// ----------------------------------------------------------------------------

type Particle = { x: number; y: number; vx: number; vy: number; r: number; a: number; glow: number };
type Shard = { x: number; y: number; size: number; rot: number; vr: number; vx: number; vy: number; sides: number };
type Edge = [number, number];

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId = 0;
    let particles: Particle[] = [];
    let shards: Shard[] = [];
    let edges: Edge[] = [];

    const rand = (min: number, max: number) => Math.random() * (max - min) + min;

    // Wire each node to a random small number of RANDOM nearby partners (deduped).
    const buildEdges = () => {
      edges = [];
      const seen = new Set<string>();
      for (let i = 0; i < particles.length; i++) {
        const want = Math.round(rand(CONFIG.minLinks, CONFIG.maxLinks));

        // Gather everyone inside the candidate radius...
        const candidates: number[] = [];
        for (let j = 0; j < particles.length; j++) {
          if (j === i) continue;
          const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (d < CONFIG.candidateRadius) candidates.push(j);
        }

        // ...then shuffle so we pick at RANDOM, not the nearest ones.
        for (let k = candidates.length - 1; k > 0; k--) {
          const m = Math.floor(Math.random() * (k + 1));
          [candidates[k], candidates[m]] = [candidates[m], candidates[k]];
        }

        for (let k = 0; k < Math.min(want, candidates.length); k++) {
          const j = candidates[k];
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (!seen.has(key)) {
            seen.add(key);
            edges.push(i < j ? [i, j] : [j, i]);
          }
        }
      }
    };

    const init = () => {
      const count = Math.min(
        Math.floor((canvas.width * canvas.height) / CONFIG.density),
        CONFIG.maxNodes
      );

      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 2 * CONFIG.speed,
          vy: (Math.random() - 0.5) * 2 * CONFIG.speed,
          r: rand(CONFIG.nodeMinR, CONFIG.nodeMaxR),
          a: rand(CONFIG.nodeAlpha * 0.55, CONFIG.nodeAlpha), // per-node brightness variation
          glow: rand(CONFIG.nodeGlow * 0.6, CONFIG.nodeGlow),
        });
      }

      shards = [];
      for (let i = 0; i < CONFIG.shardCount; i++) {
        shards.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: rand(40, 130),
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.0015,
          vx: (Math.random() - 0.5) * 0.08,
          vy: (Math.random() - 0.5) * 0.08,
          sides: 3 + Math.floor(Math.random() * 2),
        });
      }

      buildEdges();
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const drawShard = (s: Shard) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.beginPath();
      for (let i = 0; i <= s.sides; i++) {
        const ang = (i / s.sides) * Math.PI * 2;
        const px = Math.cos(ang) * s.size;
        const py = Math.sin(ang) * s.size;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.fillStyle = `rgba(${CONFIG.shardColor}, ${CONFIG.shardAlpha})`;
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1) faint drifting shards (depth)
      for (const s of shards) {
        s.x += s.vx;
        s.y += s.vy;
        s.rot += s.vr;
        if (s.x < -150) s.x = canvas.width + 150;
        if (s.x > canvas.width + 150) s.x = -150;
        if (s.y < -150) s.y = canvas.height + 150;
        if (s.y > canvas.height + 150) s.y = -150;
        drawShard(s);
      }

      // 2) advance nodes (bounce off edges)
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }

      // 3) constellation links — fixed edges, opacity fading by current distance
      ctx.lineCap = "round";
      for (const [i, j] of edges) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        if (dist >= CONFIG.linkFadeDist) continue;
        const t = 1 - dist / CONFIG.linkFadeDist; // 1 = close, 0 = far
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineWidth = CONFIG.linkWidth * t;
        ctx.strokeStyle = `rgba(${CONFIG.linkColor}, ${CONFIG.linkAlpha * t})`;
        ctx.stroke();
      }

      // 4) glowing nodes on top
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${CONFIG.nodeColor}, ${p.a})`;
        ctx.shadowColor = `rgba(${CONFIG.nodeColor}, ${p.a})`;
        ctx.shadowBlur = p.glow;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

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

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: CONFIG.bg }}
    />
  );
}