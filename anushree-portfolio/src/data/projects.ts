import type { SkillId } from "./skills";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  label: string;
  fit?: "cover" | "contain";
}

export type DemoStatus = "live" | "unavailable";

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  skills: SkillId[];
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  demoStatus?: DemoStatus;
  paperUrl?: string;
  note?: string;
  featured?: boolean;
  preview: string;
  previewAlt: string;
  screenshots?: ProjectScreenshot[];
}

export function hasLiveDemo(project: Project): boolean {
  return project.demoStatus === "live" && Boolean(project.demoUrl);
}

export const projects: Project[] = [
  {
    id: "intersection-alert",
    title: "Intersection Alert System",
    category: "TinyML / IoT",
    summary: "A smart intersection alert system powered by IoT and TinyML at the edge.",
    description:
      "An IoT-based smart intersection alert system built around TinyML edge intelligence. Selected under the Karnataka State Council for Science and Technology (KSCST) 49th Series of Student Projects Programme, 2025-26.",
    skills: ["tinyml-iot"],
    technologies: ["IoT", "TinyML", "Edge intelligence"],
    paperUrl:
      "https://www.irjet.net/archives/V12/i11/IRJET-V12I11173.pdf",
    note: "KSCST 49th Series · 2025-26",
    featured: true,
    preview: "/projects/intersection-alert.svg",
    previewAlt: "Illustration of a monitored road junction with a warning display, sensor and camera",
  },
  {
    id: "agribot",
    title: "AgroBot",
    category: "Conversational AI",
    summary: "A farming advisor that speaks in plain language.",
    description:
      "A purpose-built farming advisor for Indian conditions. It recommends crops, explains fertilizer ratios, helps diagnose pests and guides irrigation decisions through a streaming chat interface built on a Groq-hosted language model.",
    skills: [
      "generative-ai",
      "nlp",
      "api-development",
      "prompt-engineering",
    ],
    technologies: ["Next.js", "TypeScript", "Groq API", "Vercel AI SDK"],
    githubUrl: "https://github.com/Anushree2005-AI/agribot",
    demoUrl: "https://agribot-lilac-nine.vercel.app/",
    demoStatus: "live",
    preview: "/projects/agribot.svg",
    previewAlt: "Illustration of a farm chatbot with a leaf and a message bubble",
  },
  {
    id: "water-footprint",
    title: "Water Footprint",
    category: "Sustainability Tool",
    summary: "A browser-based calculator for everyday water use.",
    description:
      "A single-page calculator that estimates direct daily water use across showers, toilet flushes, laundry, dishwashing and gardening, then adds an indirect food footprint. It compares the total against a 135-litre daily baseline, runs entirely in the browser and is published through GitHub Pages.",
    skills: ["api-development"],
    technologies: ["HTML", "Tailwind CSS", "JavaScript", "GitHub Pages"],
    githubUrl:
      "https://github.com/Anushree2005-AI/Water-Footer-Calculator",
    demoUrl:
      "https://anushree2005-ai.github.io/Water-Footer-Calculator/",
    demoStatus: "live",
    preview: "/projects/water-footprint.svg",
    previewAlt: "Illustration of a smiling water droplet",
  },
  {
    id: "ecoimpact-scanner",
    title: "Eco Impact Scanner",
    category: "Environmental Visualisation",
    summary: "A simulated view of pollution, deforestation and temperature stress.",
    description:
      "An interactive visual study of environmental impact through three selectable overlay layers on a rotating Earth: global pollution, deforestation patterns and temperature stress. The layers are simulated for discussion and awareness, not live environmental measurements. Selecting a card switches the active view.",
    skills: [],
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "CSS animations",
      "IntersectionObserver",
      "Vercel",
    ],
    githubUrl: "https://github.com/Anushree2005-AI/EcoImpactScanner",
    demoUrl: "https://eco-impact-scanner-murex.vercel.app/",
    demoStatus: "live",
    preview: "/projects/ecoimpact-scanner.svg",
    previewAlt:
      "Illustration of a globe with a location pin, environmental data rings and a small chart",
    screenshots: [
      {
        src: "/projects/ecoimpact/pollution-layer.jpg",
        alt: "Eco Impact Scanner hero with the simulated global pollution layer active on the Earth globe",
        label: "Pollution layer",
      },
      {
        src: "/projects/ecoimpact/deforestation-layer.jpg",
        alt: "Eco Impact Scanner hero with the simulated deforestation layer active on the Earth globe",
        label: "Deforestation layer",
      },
      {
        src: "/projects/ecoimpact/temperature-layer.jpg",
        alt: "Eco Impact Scanner hero with the simulated temperature stress layer active on the Earth globe",
        label: "Temperature stress",
      },
      {
        src: "/projects/ecoimpact/project-activities.jpg",
        alt: "Eco Impact Scanner project activities cards for pollution, deforestation and temperature stress",
        label: "Project activities",
      },
    ],
  },
  {
    id: "croptimizer",
    title: "Croptimizer",
    category: "Agri Machine Learning",
    summary: "Crop and fertilizer guidance from soil conditions.",
    description:
      "An AI-powered recommendation system that analyzes soil color, N-P-K levels and pH, then suggests suitable crops and a fertilizer plan. The Flask app serves trained model and encoder pipelines through a browser-based interface.",
    skills: ["python", "machine-learning"],
    technologies: ["Python", "Flask", "scikit-learn", "Random Forest", "HTML/CSS"],
    githubUrl:
      "https://github.com/Anushree2005-AI/Crop_prediction-and-Fertilizer-Recommendation",
    preview: "/projects/croptimizer.svg",
    previewAlt:
      "Illustration of a sprouting plant beside soil data and a recommendation card",
  },
  {
    id: "pratham-chikitsa",
    title: "Pratham Chikitsa",
    category: "Healthcare Accessibility",
    summary: "Offline first aid when connectivity fails.",
    description:
      "An Android emergency healthcare app built for rural and low-network settings. It offers offline first-aid guidance for conditions such as burns, choking, fractures and snake bites, a camera-assisted symptom flow, a CPR timing assistant, SOS calling and a healthcare chatbot.",
    skills: [],
    technologies: ["Kotlin", "Android Studio", "CameraX", "Material Design", "RecyclerView"],
    githubUrl: "https://github.com/Anushree2005-AI/PrathamChikitsa",
    preview: "/projects/pratham-chikitsa.svg",
    previewAlt:
      "Illustration of a medical cross, heartbeat line and CPR timer",
  },
  {
    id: "smart-doc-qa",
    title: "Smart Doc QA",
    category: "Document Intelligence",
    summary: "Grounded answers from the documents you upload.",
    description:
      "Upload a PDF or text file and ask it questions. The app splits the document into overlapping chunks, ranks the most relevant passages with cosine similarity and answers with a Groq Llama model that cites its sources.",
    skills: [
      "generative-ai",
      "nlp",
      "api-development",
      "prompt-engineering",
      "rag-retrieval",
    ],
    technologies: ["Next.js", "TypeScript", "Groq API", "pdf-parse"],
    preview: "/projects/smart-doc-qa.svg",
    previewAlt: "Illustration of stacked documents and a search lens",
  },
  {
    id: "fake-news-predictor",
    title: "Fake News Predictor",
    category: "NLP Classification",
    summary: "A text classifier with a deliberately simple core.",
    description:
      "Classifies news articles as real or fake using TF-IDF features and a logistic regression model. Text is cleaned and normalized with NLTK, then served through a focused Flask interface.",
    skills: ["python", "machine-learning", "nlp"],
    technologies: ["Python", "Flask", "scikit-learn", "NLTK", "TF-IDF"],
    githubUrl: "https://github.com/Anushree2005-AI/Fake-News-Predictor",
    preview: "/projects/fake-news-predictor.svg",
    previewAlt: "Illustration of a newspaper crossed out and a magnifying glass",
  },
  {
    id: "mnist-digit-recognition",
    title: "Digit Recognition",
    category: "Computer Vision",
    summary: "Reading handwritten digits from uploaded images.",
    description:
      "A Streamlit application that preprocesses uploaded digit images with OpenCV, classifies them with a 100-tree Random Forest and returns confidence scores for every digit. It handles inverted backgrounds and shows both the original and processed image.",
    skills: [
      "python",
      "machine-learning",
      "computer-vision",
      "model-evaluation",
    ],
    technologies: ["Python", "Streamlit", "OpenCV", "scikit-learn", "NumPy"],
    githubUrl:
      "https://github.com/Anushree2005-AI/MNIT-number-recognisations",
    preview: "/projects/mnist-digit-recognition.svg",
    previewAlt: "Illustration of a handwritten seven inside scanner brackets",
  },
  {
    id: "wine-quality-predictor",
    title: "Wine Quality",
    category: "Classical ML",
    summary: "A transparent classifier for a chemistry dataset.",
    description:
      "A red-wine quality classifier trained on physicochemical properties from the UCI repository. The project covers data cleaning, feature analysis and a Random Forest classifier evaluated on a held-out split.",
    skills: ["python", "machine-learning", "model-evaluation"],
    technologies: ["Python", "pandas", "scikit-learn", "Matplotlib", "Seaborn"],
    githubUrl: "https://github.com/Anushree2005-AI/Wine-Quality-Predictor",
    preview: "/projects/wine-quality-predictor.svg",
    previewAlt: "Illustration of a wine glass with data marks",
  },
  {
    id: "movie-sentiment-analysis",
    title: "Film Sentiment",
    category: "NLP and Sentiment",
    summary: "Reading the emotional shape of a film review.",
    description:
      "A Flask application that analyzes movie reviews with VADER, then surfaces keyword counts, emotional cues and genre indicators alongside sentence-level sentiment scores.",
    skills: ["python", "nlp"],
    technologies: ["Python", "Flask", "VADER"],
    githubUrl:
      "https://github.com/Anushree2005-AI/Movie-Sentimental-Analysis",
    preview: "/projects/movie-sentiment.svg",
    previewAlt: "Illustration of a film strip with a sentiment waveform",
  },
  {
    id: "n8n-popularity-engine",
    title: "n8n Popularity Engine",
    category: "Data and API Engineering",
    summary: "Evidence-based rankings from scattered engagement data.",
    description:
      "A system that identifies popular n8n workflows using real engagement signals from YouTube, the n8n community forum and Google Trends. It normalizes the evidence into a unified score, stores it in SQLite, exposes it through FastAPI and visualizes it in Streamlit.",
    skills: ["python", "api-development"],
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Streamlit",
      "pytrends",
    ],
    githubUrl:
      "https://github.com/Anushree2005-AI/n8n-Popularity-Dashboard-",
    demoUrl:
      "https://n8npopularitieskexqs5ayxxs8uyxedok7pn.streamlit.app/",
    demoStatus: "unavailable",
    preview: "/projects/n8n-popularity.svg",
    previewAlt: "Illustration of connected data nodes and a bar chart",
  },
];

export function projectsForSkill(skillId: SkillId): Project[] {
  return projects.filter((project) => project.skills.includes(skillId));
}
