import { PROFILE_DATA } from "@/data/profile";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-24 px-4">
      <Reveal>
        <h2 className="gradient-purple font-display font-bold text-4xl sm:text-5xl text-center">
          About Me
        </h2>
      </Reveal>

      <div className="mt-16 max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Photo with orbit ring */}
        <Reveal className="flex justify-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
            <div className="orbit-ring absolute -inset-10" />
            <div className="w-full h-full rounded-full p-2 bg-gradient-to-br from-indigo-600/50 via-purple-700/40 to-transparent">
              <img
                src="/profile.png"
                alt={PROFILE_DATA.name}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Bio */}
        <Reveal delay={120}>
          <h3 className="text-white font-display font-bold text-2xl sm:text-3xl leading-snug">
            {PROFILE_DATA.title} building production-ready intelligent systems
          </h3>

          <h2 className="mt-6 text-slate-400 leading-relaxed">{PROFILE_DATA.intro}</h2>
        </Reveal>
      </div>
    </section>
  );
}