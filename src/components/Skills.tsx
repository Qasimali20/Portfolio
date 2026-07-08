import Reveal from "./Reveal";

/**
 * Featured skills with proficiency bars (reference-style layout).
 * Levels are indicative — tweak the numbers to whatever feels honest.
 */
const SKILL_CARDS = [
  {
    title: "Core Engineering",
    skills: [
      { icon: "\u{1F40D}", name: "Python", level: 90 },
      { icon: "\u26A1", name: "FastAPI", level: 78 },
      { icon: "\u{1F433}", name: "Docker & Deployment", level: 72 },
    ],
  },
  {
    title: "LLM & Agentic Systems",
    skills: [
      { icon: "\u{1F517}", name: "LangChain & RAG Pipelines", level: 94 },
      { icon: "\u{1F9E9}", name: "Agentic AI Workflows", level: 74 },
      { icon: "\u{1F680}", name: "vLLM Inference", level: 70 },
    ],
  },
  {
    title: "ML Frameworks",
    skills: [
      { icon: "\u{1F525}", name: "PyTorch", level: 68 },
      { icon: "\u{1F9E0}", name: "TensorFlow", level: 85 },
    ],
  },
  {
    title: "MLOps & Edge",
    skills: [
      { icon: "\u{1F4CA}", name: "MLflow", level: 75 },
      { icon: "\u{1F916}", name: "Edge AI (Raspberry Pi / Jetson)", level: 88 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4">
      <Reveal>
        <h2 className="gradient-blue font-display font-bold text-4xl sm:text-5xl text-center">
          Skills &amp; Technologies
        </h2>
        <p className="mt-5 text-slate-400 text-center text-lg">
          Technologies and tools I use to build intelligent systems
        </p>
      </Reveal>

      <div className="mt-16 max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {SKILL_CARDS.map((card, i) => (
          <Reveal key={card.title} delay={(i % 2) * 120}>
            <div className="glass glass-hover p-8 h-full">
              <h3 className="text-white font-display font-semibold text-xl text-center">
                {card.title}
              </h3>
              <div className="mt-8 space-y-6">
                {card.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="flex items-center gap-2.5 text-slate-200 text-sm">
                        {/* <span className="text-lg leading-none">{skill.icon}</span> */}
                        {skill.name}
                      </span>
                      <span className="text-purple-400 text-sm">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div className="skill-bar-fill" style={{ "--level": `${skill.level}%` } as React.CSSProperties} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
