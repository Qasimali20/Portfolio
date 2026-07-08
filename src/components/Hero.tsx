import { PROFILE_DATA } from "@/data/profile";
import { BrainCircuit, Cpu, Zap } from "lucide-react";

export default function Hero() {
  const keywords = ["Agentic AI & RAG", "Computer Vision", "MLOps", "Edge AI"];

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="gradient-name font-display font-extrabold uppercase tracking-tight text-5xl sm:text-7xl lg:text-8xl leading-tight">
        {PROFILE_DATA.name}
      </h1>

      <p className="mt-4 text-white font-display font-bold text-3xl sm:text-5xl">
        Welcome to My Portfolio
      </p>

      <p className="mt-6 text-slate-400 text-lg sm:text-xl">
        Exploring AI, ML &amp; Intelligent Systems
      </p>

      {/* Circular icon badges */}
      <div className="mt-10 flex items-center gap-6">
        {[BrainCircuit, Cpu, Zap].map((Icon, i) => (
          <div
            key={i}
            className="w-20 h-20 rounded-full flex items-center justify-center border border-indigo-400/25 bg-indigo-950/40 backdrop-blur-sm shadow-[0_0_30px_-8px_rgba(99,102,241,0.5)]"
          >
            <Icon className="w-8 h-8 text-blue-400" strokeWidth={1.6} />
          </div>
        ))}
      </div>

      <p className="mt-10 text-slate-400 text-base">{PROFILE_DATA.title} &middot; GIKI &rsquo;26</p>

      <p className="mt-4 text-blue-400 text-sm sm:text-base">
        {keywords.join(" \u2022 ")}
      </p>
    </section>
  );
}
