"use client";
import { PROFILE_DATA } from "@/data/profile";
import { TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [progress, setProgress] = useState(0); // 0 → 1 along the line
  const [active, setActive] = useState(0);     // index of current card

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const el = timelineRef.current;
      if (!el) return;

      // The "reading point" — a spot 45% down the viewport. The indicator
      // marks where this point currently sits along the timeline.
      const trigger = window.innerHeight * 0.45;
      const rect = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (trigger - rect.top) / rect.height));
      setProgress(p);

      // Active card = the last one whose top has crossed the reading point
      let idx = 0;
      itemRefs.current.forEach((item, i) => {
        if (item && item.getBoundingClientRect().top < trigger + 40) idx = i;
      });
      setActive(idx);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="experience" className="py-24 px-4">
      <Reveal>
        <h2 className="gradient-teal font-display font-bold text-4xl sm:text-5xl text-center">
          Experience Timeline
        </h2>
        <p className="mt-5 text-slate-400 text-center text-lg">
          My journey in AI engineering and data science
        </p>
      </Reveal>

      <div ref={timelineRef} className="relative mt-20 max-w-5xl mx-auto">
        {/* Base line (dim) */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-slate-700/40 md:-translate-x-px" />

        {/* Filled line — grows with scroll */}
        <div
          className="absolute left-4 md:left-1/2 top-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 md:-translate-x-px shadow-[0_0_8px_rgba(139,92,246,0.6)]"
          style={{ height: `${progress * 100}%` }}
        />

        {/* Sliding indicator */}
        <div
          className="absolute left-4 md:left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transition-[top] duration-100 ease-out"
          style={{ top: `${progress * 100}%` }}
        >
          <div className="relative w-5 h-5">
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-full bg-purple-500/40 animate-ping" />
            {/* Core dot */}
            <span className="absolute inset-1 rounded-full bg-gradient-to-br from-blue-400 to-pink-500 shadow-[0_0_14px_rgba(168,85,247,0.9)]" />
            {/* Arrow toward the active card (flips sides on desktop, always right on mobile) */}
            <span
              className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-0 h-0
              border-y-[5px] border-y-transparent transition-all duration-300
              ${
                active % 2 === 0
                  ? "-left-4 border-r-0 border-l-[7px] border-l-purple-400"
                  : "-right-4 border-l-0 border-r-[7px] border-r-purple-400"
              }`}
            />
            <span className="md:hidden absolute top-1/2 -translate-y-1/2 -right-4 w-0 h-0 border-y-[5px] border-y-transparent border-l-[7px] border-l-purple-400" />
          </div>
        </div>

        <div className="space-y-16">
          {PROFILE_DATA.experiences.map((exp, i) => {
            const left = i % 2 === 0;
            const isActive = i === active;
            return (
              <Reveal key={`${exp.role}-${exp.company}`}>
                <div
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  className={`relative md:w-[calc(50%-2.5rem)] ml-12 md:ml-0 ${left ? "" : "md:ml-auto"}`}
                >
                  {/* Node on the line — brightens when active */}
                  {/* <span
                    className={`absolute top-8 w-3.5 h-3.5 rounded-full ring-4 ring-[#04040f] transition-all duration-300
                    -left-[2.45rem] md:left-auto ${left ? "md:-right-[2.95rem]" : "md:-left-[2.95rem]"}
                    ${
                      isActive
                        ? "bg-gradient-to-br from-blue-400 to-pink-500 scale-125 shadow-[0_0_12px_rgba(168,85,247,0.9)]"
                        : "bg-slate-600"
                    }`}
                  /> */}
                  <div
                    className={`glass glass-hover p-6 transition-colors duration-300 ${
                      isActive ? "!border-purple-400/50" : ""
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0">
                        <TrendingUp className="w-5 h-5 text-white" strokeWidth={1.8} />
                      </div>
                      <div>
                        <h3 className="text-white font-display font-semibold text-lg leading-tight">{exp.role}</h3>
                        <p className="text-blue-400 text-sm">{exp.company}</p>
                      </div>
                    </div>

                    <p className="mt-4 text-slate-500 text-sm">{exp.period}</p>

                    <ul className="mt-3 space-y-2">
                      {exp.points.map((point) => (
                        <li key={point} className="text-slate-400 text-sm leading-relaxed flex gap-2">
                          <span className="text-purple-400 mt-1">&#9656;</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}