export interface Achievement {
  title: string;
  category: string;
  organization: string;
  year: string;
  result: string;
  description: string;
  icon: "trophy" | "globe" | "award" | "medal";
  technologies?: string[];
  link?: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "All Pakistan Prompt Engineering Competition",
    category: "National Competition",
    organization: "Pakistan",
    year: "2025",
    result: "🏆 Winner",
    icon: "trophy",
    description:
      "Secured first position in the All Pakistan Prompt Engineering Competition by demonstrating advanced prompt engineering techniques, LLM optimization, and practical AI problem-solving.",
    technologies: [
      "Prompt Engineering",
      "LLMs",
      "GPT",
      "Generative AI",
    ],
  },
//   {
//     title: "NextGen GPT AI Hackathon",
//     category: "International Hackathon",
//     organization: "LabLab.ai × Clarifai",
//     year: "2024",
//     result: "Participant",
//     icon: "globe",
//     description:
//       "Developed Architex-AI, an intelligent platform that generates personalized 3D architectural concepts using multimodal large language models.",
//     technologies: [
//       "GPT-4",
//       "DALL·E",
//       "Vision AI",
//       "Next.js",
//     ],
//     link:
//       "https://lablab.ai/ai-hackathons/nextgen-gpt-ai-hackathon/neural-vista/architex-ai",
//   },
  {
    title: "Co-Creating with GPT-5 Hackathon",
    category: "International Hackathon",
    organization: "LabLab.ai",
    year: "2025",
    result: "Participant",
    icon: "globe",
    description:
      "Built an AI-powered PCOS Assistant providing personalized health insights using GPT-5 and modern AI workflows.",
    technologies: [
      "GPT-5",
      "AI Agents",
      "Healthcare AI",
      "Next.js",
    ],
    link:
      "https://lablab.ai/ai-hackathons/co-creating-with-gpt-5/twin-sparks/ai-powered-pcos-assistant",
  },
  {
    title: "ElevenLabs AI Hackathon",
    category: "International Hackathon",
    organization: "LabLab.ai × ElevenLabs",
    year: "2024",
    result: "Participant",
    icon: "globe",
    description:
      "Created Narraitor, an AI storytelling platform that combines generative AI with realistic speech synthesis for immersive narration.",
    technologies: [
      "ElevenLabs",
      "Voice AI",
      "LLMs",
      "Generative AI",
    ],
    link:
      "https://lablab.ai/ai-hackathons/eleven-labs-ai-hackathon/tech-wizards/narraitor",
  },
  {
    title: "Llama 2 Hackathon",
    category: "International Hackathon",
    organization: "LabLab.ai × Clarifai",
    year: "2023",
    result: "Participant",
    icon: "globe",
    description:
      "Built Flair, an AI application leveraging Meta Llama 2 and Clarifai APIs to solve real-world challenges through generative AI.",
    technologies: [
      "Llama 2",
      "Clarifai",
      "Python",
      "Generative AI",
    ],
    link:
      "https://lablab.ai/ai-hackathons/llama-2-hackathon-with-clarifai/tech-wizards/flair",
  },
];