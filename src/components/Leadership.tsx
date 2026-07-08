import { PROFILE_DATA } from "@/data/profile";
import { Users } from "lucide-react";
import Reveal from "./Reveal";

export default function Leadership() {
  return (
    <section id="leadership" className="py-24 px-4">
      <Reveal>
        <h2 className="gradient-teal font-display font-bold text-4xl sm:text-5xl text-center">
          Leadership
        </h2>
        <p className="mt-5 text-slate-400 text-center text-lg">
          Leading engineering teams at GIKI&rsquo;s national-champion robotics society
        </p>
      </Reveal>

      <div className="mt-16 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {PROFILE_DATA.leadership.map((role, i) => (
          <Reveal key={role.role} delay={i * 120}>
            <div className="glass glass-hover p-6 h-full flex flex-col">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center">
                <Users className="w-5 h-5 text-white" strokeWidth={1.8} />
              </div>
              <h3 className="mt-4 text-white font-display font-semibold text-lg leading-snug">{role.role}</h3>
              <p className="mt-1 text-blue-400 text-sm">{role.team}</p>
              <p className="mt-1 text-slate-500 text-sm">{role.period}</p>
              <ul className="mt-4 space-y-2 flex-1">
                {role.points.map((p) => (
                  <li key={p} className="text-slate-400 text-sm leading-relaxed flex gap-2">
                    <span className="text-teal-400 mt-1">&#9656;</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
