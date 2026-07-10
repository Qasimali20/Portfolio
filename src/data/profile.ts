export interface Project {
  id: string;
  title: string;
  category: 'LLMs & RAG' | 'Computer Vision & Geospatial' | 'Robotics & Multimodal' | 'AI Security & Core ML';
  description: string;
  problem: string;
  solution: string;
  tech: string[];
  impact: string[];
  githubUrl?: string; 
  demoUrl?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Publication {
  title: string;
  venue: string;
  location: string;
  year: string;
  highlights: string[];
  doiUrl?: string;
}

export interface LeadershipRole {
  team: string;
  role: string;
  period: string;
  points: string[];
}

export const PROFILE_DATA = {
  name: "Muhammad Qasim Ali",
  title: "AI/ML Engineer",
  headline: "AI Engineer | Agentic AI & RAG Systems | MLOps & LLMOps | Computer Vision | Edge AI Deployment",
  tagline: "Building production-ready AI systems across RAG, computer vision, robotics, satellite imagery, and edge deployment.",
  intro: "I am an AI/ML Engineer focused on Computer Vision, Machine Learning, and Generative AI systems. Experienced in building RAG pipelines, deploying ML models with MLOps practices, and optimizing LLM inference for edge devices. Skilled in Python and deep learning frameworks, with a focus on scalable, production-ready AI systems",
  location: "Lahore, Pakistan",
  emails: {
    primary: "alimqasim427@gmail.com",
  },
  socials: {
    github: "https://github.com/Qasimali20",
    linkedin: "https://www.linkedin.com/in/muhammad-qasim-ali-ai/" 
  },
  resumePath: "/resume/Resume-Muhammad Qasim Ali.pdf",
  
  badges: [
    // "GIKI '26", "PITB AI Intern", "Nayatel AI Intern", "Published Research",
    "RAG Systems", "Computer Vision", "MLOps", "Edge AI"
  ],

  experiences: [
    {
      role: "Artificial Intelligence Intern",
      company: "Punjab Information Technology Board (PITB)",
      period: "June 2025 - August 2025",
      points: [
        "Engineered a UNet-based semantic segmentation pipeline to predict soil moisture index masks from Sentinel-2 multispectral imagery (13-band, 10-60m resolution), achieving a 0.89 mean IoU.",
        "Integrated MLflow for unified experiment tracking, granular model versioning, and performance optimization monitoring.",
        "Deployed a Hybrid Search RAG chatbot for 'Maryam Ki Dastak' using BM25, Milvus VectorDB, bge embeddings, Qwen3-8B-AWQ, and vLLM.",
        "Configured structural hallucination guardrails and precision reranking, improving retrieval accuracy by 22% and slashing irrelevant responses by 30%."
      ]
    },
    {
      role: "Artificial Intelligence Intern",
      company: "Nayatel",
      period: "July 2024 - August 2024",
      points: [
        "Built an enterprise-focused customer support chatbot using advanced LangChain RAG pipelines paired with LLaMA3-8B.",
        "Trained and evaluated pipelines on a domain-specific 5k Q&A knowledge dataset, recording a 92% precision score during human-in-the-loop evaluation layers.",
        "Containerized and deployed architecture via Flask, ReactJS, and Docker, successfully handling over 1,000 daily queries with ultra-low latency."
      ]
    },
    {
      role: "Data Analysis Trainer",
      company: "iCodeGuru",
      period: "December 2023 - February 2024",
      points: [
        "Trained global students in core data analytics methodologies, structural engineering tools, and practical production workflows."
      ]
    },
    {
      role: "DSA Trainer",
      company: "iCodeGuru",
      period: "October 2023 - February 2024",
      points: [
        "Instructed learners on data structures, algorithmic complexities, and rigorous engineering problem-solving approaches."
      ]
    }
  ] as Experience[],

  projects: [

  {
    id: "humanoid-robot",
    title: "Multimodal Humanoid Robot for Autistic Support",
    category: "Robotics & Multimodal",
    description: "An assistive companion robot that uses computer vision and voice interaction to support children with autism.",
    problem: "A single board couldn't handle real-time video, speech processing, and movement control at once without lagging.",
    solution: "Built a split-compute architecture on a Jetson Orin Nano with dual Raspberry Pis, distributing object detection, facial recognition, and voice-command processing across cores to run in parallel.",
    tech: ["Jetson Orin Nano", "Python", "OpenCV", "SpeechRecognition", "Linux Robotics"],
    impact: ["Ran real-time object detection, facial recognition, and voice commands concurrently without frame drops during live tracking"],
    githubUrl: "https://github.com/Qasimali20/Dhayan-FYP",
  },
  {
    id: "urdu-deepfake",
    title: "Urdu Audio Deepfake Detection",
    category: "Audio & Deep Learning",
    description: "A deep learning model that detects AI voice-cloning in Urdu, a low-resource language underserved by existing tools.",
    problem: "Most audio-deepfake detectors are trained on English and misclassify South Asian speech and dialects.",
    solution: "Built a CNN + LSTM model on Mel-spectrogram and MFCC features to detect cloned Urdu speech and flag AI-generated audio.",
    tech: ["CNN", "LSTM", "MFCC", "Mel-spectrograms", "Python", "Librosa"],
    impact: ["Achieved 92% accuracy detecting Urdu voice-cloning, addressing misinformation in a low-resource language"],
    githubUrl: "https://github.com/Qasimali20/Urdu-Audio-Deepfake",
  },
  {
    id: "pcos-assistant",
    title: "AI-Powered Multimodal PCOS Assistant",
    category: "Healthcare AI & Computer Vision",
    description: "A multimodal PCOS pipeline that classifies ultrasound scans and analyzes symptoms, with an agent for appointment scheduling.",
    problem: "Clinical AI often gives predictions without explanation, making it hard for doctors to trust or verify results.",
    solution: "Paired a ResNet-50 classifier that detects follicular patterns in ultrasound scans with Grad-CAM for interpretability, plus a LangChain symptom analyzer and an n8n agent for automated appointment scheduling.",
    tech: ["ResNet-50", "Grad-CAM", "LangChain", "n8n Automation", "Python", "PyTorch"],
    impact: ["95%+ classification accuracy on ultrasound scans, with Grad-CAM overlays for explainability"],
    githubUrl: "https://github.com/Qasimali20/AI-PCOS",
  },
  {
    id: "cotton-yield",
    title: "Cotton Detection & Yield Prediction",
    category: "Computer Vision & AgriTech",
    description: "A computer vision system that detects cotton plants and bolls from field imagery to support yield prediction.",
    problem: "Shadows, overlapping foliage, and changing outdoor light make plant detection unreliable with standard models.",
    solution: "Trained a YOLOv12 detection model on ground-level imagery gathered from multiple farm locations to count plants and bolls under varied field conditions.",
    tech: ["YOLOv12", "Python", "Computer Vision", "PyTorch", "Data Augmentation"],
    impact: ["Reached 94% mAP@0.5 for plant detection on real crop-field data to support yield prediction"],
    githubUrl: "https://github.com/Qasimali20/Cotton-Detection",
  },
  {
    id: "rag-chatbot",
    title: "Hybrid Search RAG Chatbot - Maryam Ki Dastak",
    category: "LLMs & RAG",
    description: "A production citizen-service chatbot answering localized government-program queries with low latency.",
    problem: "Dense vector search failed on exact policy codes, and a plain LLM hallucinated procedural steps.",
    solution: "Built a hybrid retrieval strategy combining BM25 keyword matching with Milvus dense embeddings (bge), served a quantized Qwen3-8B-AWQ model via vLLM, and added hallucination guardrails and reranking.",
    tech: ["BM25", "Milvus", "bge embeddings", "Qwen3-8B-AWQ", "vLLM", "Python", "FastAPI"],
    impact: ["Improved retrieval accuracy by 22%", "Cut irrelevant responses by 30%"],
  },
  {
    id: "satellite-segmentation",
    title: "Satellite Imagery Soil Moisture Segmentation",
    category: "Computer Vision & Geospatial",
    description: "A U-Net segmentation pipeline that predicts soil-moisture index masks from multispectral satellite imagery.",
    problem: "Traditional index calculations are inconsistent over time and disrupted by cloud cover in multispectral data.",
    solution: "Built an end-to-end U-Net semantic-segmentation pipeline on 13-band Sentinel-2 imagery (10–60m resolution), with MLflow for experiment tracking, model versioning, and performance monitoring.",
    tech: ["UNet", "Sentinel-2 Data", "MLflow", "Python", "PyTorch", "Rasterio"],
    impact: ["Achieved 0.89 mean IoU on soil-moisture masks across varied terrain"],
  },
] as Project[],

  skills: [
    { category: "AI / ML Core", skills: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Audio ML", "Semantic Segmentation", "Object Detection", "Model Evaluation"] },
    { category: "LLM / RAG Stack", skills: ["LangChain", "RAG Pipelines", "Agentic AI", "Hybrid Search", "BM25", "Milvus VectorDB", "FAISS", "bge embeddings", "Qwen", "LLaMA", "Gemini", "vLLM", "Reranking", "Hallucination Guardrails"] },
    { category: "MLOps / LLMOps", skills: ["MLflow", "Model Versioning", "Experiment Tracking", "Inference Optimization", "Deployment Pipelines", "Monitoring Systems"] },
    { category: "Computer Vision Specs", skills: ["UNet Architecture", "YOLO Series (v12)", "ResNet50", "Grad-CAM Explainability", "Facial Recognition", "Satellite Imagery Analytics", "Medical Image Processing"] },
    { category: "Backend & Environments", skills: ["Python", "Flask", "FastAPI", "ReactJS", "Docker Containers", "RESTful APIs", "Cloud Infrastructure", "Edge Deployments"] },
    { category: "Hardware Engineering", skills: ["NVIDIA CUDA Execution", "Raspberry Pi Integration", "Edge AI Runtimes", "GPU Resource Optimization"] },
    { category: "Data Tools & Ecosystems", skills: ["NumPy", "Pandas", "Scikit-learn", "Jupyter Environments", "Git Versioning", "GitHub Engineering workflow", "n8n Workflow Automation"] }
  ] as SkillGroup[],

  education: [
    { institution: "Ghulam Ishaq Khan Institute of Engineering Sciences and Technology (GIKI)", degree: "Bachelor of Science in Artificial Intelligence", period: "September 2022 - June 2026" },
    { institution: "Forman Christian College", degree: "FSC Pre-Engineering", period: "June 2020 - July 2022" }
  ],

  publications: [
    {
      title: "Malaria Cell Classification Using CNN: A Deep Learning Approach",
      venue: "International Conference on Artificial Intelligence (ICAI 2024)",
      location: "Varna, Bulgaria",
      year: "2024",
      highlights: ["Developed and optimized a CNN pipeline for malaria-infected cell classification from microscopic blood smears.", "Achieved a 96% diagnostic classification accuracy while maintaining hyper-lean execution layers suitable for field environments."]
    }
  ] as Publication[],

  leadership: [
    { team: "Team Techno (GIKI Robotics Team)", role: "Team Manager", period: "November 2024 - June 2026", points: ["Directed operational execution matrices for a 45+ multi-disciplinary engineering roster.", "Designed systematic onboarding pipelines smoothly integrating 25+ technical recruits into standard hardware/software tasks.", "Coordinated workflows helping secure championship honors across national robotics challenges."] },
    { team: "Team Techno", role: "Sponsorship Head", period: "March 2024 - April 2025", points: ["Drafted rigorous, multi-tiered institutional corporate sponsor offering profiles.", "Targeted and engaged industrial enterprise partners explicitly aligned with autonomous technology initiatives."] },
    { team: "Team Techno", role: "Subhead Autonomy & Robotics Integration (A&RI)", period: "October 2023 - April 2024", points: ["Supervised architectural programming logic for real-time obstacle avoidance and tracking paths.", "Successfully combined autonomous microcontroller modules with heavy mechanical structures."] }
  ] as LeadershipRole[],

  certifications: [
    "Building Statistical Models in R: Linear Regression",
    "Power BI for Beginners: Introduction to Business Intelligence",
    "Getting Started with R",
    "Llama 2 Hackathon with Clarifai Ecosystems",
    "ElevenLabs AI Hackathon"
  ]
};