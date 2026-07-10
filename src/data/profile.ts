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
      description: "An assistive technological framework optimized for custom robotic hardware runtimes.",
      problem: "Single-board processing configurations bottlenecked when handling simultaneous video ingestion, translation pipelines, and localized movement controls.",
      solution: "Designed a split-compute architecture distributing real-time Object Detection, facial metric tracking, and audio command pipelines across a parallelized dual Raspberry Pi core configuration.",
      tech: ["Jetson Orin Nano", "Python", "OpenCV", "SpeechRecognition", "Linux Robotics"],
      impact: ["Maintained continuous companion interactivity with zero runtime frame drops during localized visual tracking"],
      githubUrl: "https://github.com/Qasimali20/Dhayan-FYP",
    },
    {
      id: "urdu-deepfake",
      title: "Urdu Audio DeepFake Detection",
      category: "AI Security & Core ML",
      description: "Audio security system trained to identify adversarial voice cloning variants in low-resource environments.",
      problem: "Audio security architectures heavily default to English phonetic profiles, misclassifying multi-dialect South Asian speech nuances.",
      solution: "Engineered a hybrid 2D CNN + LSTM Deep Learning model analyzing combined computational inputs from structural Mel-spectrograms and MFCC audio extractions.",
      tech: ["CNN", "LSTM", "MFCC", "Mel-spectrograms", "Python", "Librosa"],
      impact: ["Validated a highly reliable 92% structural verification accuracy signature for Urdu deepfake protection"],
      githubUrl: "https://github.com/Qasimali20/Urdu-Audio-Deepfake",
    },
    {
      id: "pcos-assistant",
      title: "AI-Powered Multimodal PCOS Assistant",
      category: "AI Security & Core ML",
      description: "Clinical support automation layer translating imaging diagnostics and symptomatic intake data into insights.",
      problem: "Diagnostic clinical operations lack seamless transparency, demanding explainable overlays prior to medical approval steps.",
      solution: "Combined dynamic LangChain clinical intake document processing with a computer vision ResNet50 framework classifying scan imagery. Provided verification telemetry natively through Grad-CAM localization layers.",
      tech: ["ResNet50", "Grad-CAM", "LangChain", "n8n Automation", "Python", "PyTorch"],
      impact: ["Recorded a 95%+ classification accuracy score on ultrasound evaluation datasets"],
      githubUrl: "https://github.com/Qasimali20/AI-PCOS",
    },
    {
      id: "cotton-yield",
      title: "Cotton Detection & Yield Prediction",
      category: "Computer Vision & Geospatial",
      description: "Precision agricultural machine vision designed for rapid multi-instance counting from field imagery.",
      problem: "Varying shadows, foliage occlusion, and unpredictable open-air lighting variables disrupt standard bounding architectures.",
      solution: "Optimized a localized ground deployment pipeline based on YOLOv12 targeting hyper-accurate multi-instance boll and plant structure detection.",
      tech: ["YOLOv12", "Python", "Computer Vision", "PyTorch", "Data Augmentation"],
      impact: ["Reached an operational mAP@0.5 score metric of 94% on dynamic native crop field data sets"],
      githubUrl: "https://github.com/Qasimali20/Cotton-Detection",
    },
    {
      id: "rag-chatbot",
      title: "Hybrid Search RAG Chatbot - Maryam Ki Dastak",
      category: "LLMs & RAG",
      description: "A production-grade citizen service chatbot system engineered to handle highly localized regulatory lookups with minimal latency.",
      problem: "Standard semantic vectors failed on strict alphanumeric policy codes; generic LLM inference produced hallucinated procedural steps.",
      solution: "Developed an architectural hybrid strategy unifying BM25 sparse keyword matching and Milvus dense embeddings. Wrapped model execution within vLLM using quantized Qwen3-8B-AWQ variants and added verification guardrails.",
      tech: ["BM25", "Milvus", "bge embeddings", "Qwen3-8B-AWQ", "vLLM", "Python", "FastAPI"],
      impact: ["Improved data retrieval accuracy by 22%", "Reduced hallucinated or irrelevant responses by 30%"]
    },
    {
      id: "satellite-segmentation",
      title: "Satellite Imagery Soil Moisture Segmentation",
      category: "Computer Vision & Geospatial",
      description: "Deep learning framework constructed to interpret environmental surface data dynamically from orbit.",
      problem: "Traditional index calculations suffer from temporal inconsistencies and cloudy multispectral artifact distribution.",
      solution: "Implemented an end-to-end custom UNet semantic segmentation processing pipeline consuming 13-band high-resolution Sentinel-2 arrays, managed systematically via MLflow pipelines.",
      tech: ["UNet", "Sentinel-2 Data", "MLflow", "Python", "PyTorch", "Rasterio"],
      impact: ["Achieved a definitive 0.89 Mean Intersection over Union (mIoU) score across complex terrain masks"]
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