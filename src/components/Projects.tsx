import { PROFILE_DATA } from "@/data/profile";
import { Bot, Satellite, Accessibility, AudioWaveform, Stethoscope, Sprout, GitFork, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";

const PROJECT_ICONS = [
  { icon: Bot, bg: "from-blue-500 to-violet-600" },
  { icon: Satellite, bg: "from-emerald-400 to-teal-600" },
  { icon: Accessibility, bg: "from-violet-500 to-fuchsia-600" },
  { icon: AudioWaveform, bg: "from-orange-500 to-rose-500" },
  { icon: Stethoscope, bg: "from-pink-500 to-rose-600" },
  { icon: Sprout, bg: "from-lime-500 to-emerald-600" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4">
      <Reveal>
        <h2 className="gradient-pink font-display font-bold text-4xl sm:text-5xl text-center">
          Featured Projects
        </h2>
        {/* <p className="mt-5 text-slate-400 text-center max-w-2xl mx-auto text-lg">
          AI/ML systems that made it out of the notebook and into production
        </p> */}
      </Reveal>

      <div className="mt-16 max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROFILE_DATA.projects.map((project, i) => {
          const { icon: Icon, bg } = PROJECT_ICONS[i % PROJECT_ICONS.length];
          return (
            <Reveal key={project.id} delay={(i % 3) * 120}>
              <div className="glass glass-hover p-6 h-full flex flex-col">
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${bg} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" strokeWidth={1.8} />
                  </div>
                  <div className="flex items-center gap-3 text-slate-500">
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`} className="hover:text-white transition-colors">
                        <ExternalLink className="w-4.5 h-4.5" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl ?? PROFILE_DATA.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="hover:text-white transition-colors"
                    >
                      <GitFork className="w-4.5 h-4.5" />
                    </a>
                  </div>
                </div>

                <h3 className="mt-5 text-white font-display font-semibold text-lg leading-snug">
                  {project.title}
                </h3>
                <p className="mt-2 text-slate-400 text-sm leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs text-blue-300 bg-blue-500/10 border border-blue-400/20">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
