"use client";

import Link from "next/link";
import {
  Trophy,
  Globe,
  Medal,
  Award,
  Calendar,
  ExternalLink,
} from "lucide-react";

import Reveal from "./Reveal";
import { ACHIEVEMENTS } from "../data/achievements";

const iconMap = {
  trophy: Trophy,
  globe: Globe,
  medal: Medal,
  award: Award,
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4">
      <Reveal>
        <h2 className="gradient-purple font-display font-bold text-4xl sm:text-5xl text-center">
          Achievements & Competitions
        </h2>
      </Reveal>

      <Reveal delay={120}>
        <p className="mt-6 max-w-3xl mx-auto text-center text-slate-400 leading-relaxed">
          A selection of national achievements and international hackathons
          showcasing my passion for Artificial Intelligence, Generative AI,
          and building impactful solutions under competitive environments.
        </p>
      </Reveal>

      {/* Statistics */}
      <Reveal delay={180}>
        <div className="mt-14 max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { value: "1", label: "National Championship" },
            { value: "4", label: "International Hackathons" },
            { value: "5+", label: "AI Solutions Built" },
            { value: "4", label: "Global Teams" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 text-center hover:border-indigo-500/40 transition"
            >
              <h3 className="text-3xl font-bold gradient-purple">
                {stat.value}
              </h3>
              <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Cards */}
      <div className="mt-16 max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {ACHIEVEMENTS.map((item, index) => {
          const Icon = iconMap[item.icon];

          return (
            <Reveal key={item.title} delay={index * 100}>
              <div className="group h-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-7 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500/40 hover:shadow-[0_0_40px_rgba(99,102,241,0.18)]">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 p-3">
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <div className="flex-1">
                    <span className="inline-flex rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
                      {item.category}
                    </span>

                    <h3 className="mt-3 text-2xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-indigo-300 font-medium">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-slate-400 leading-relaxed">
                  {item.description}
                </p>

                {/* Tech Stack */}
                {item.technologies && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    {item.year}
                  </div>

                  <span
                    className={`font-semibold text-sm ${
                      item.result.includes("Winner")
                        ? "text-yellow-400"
                        : "text-emerald-400"
                    }`}
                  >
                    {item.result}
                  </span>
                </div>

                {item.link && (
                  <div className="mt-6">
                    <Link
                      href={item.link}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                      View Project
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}