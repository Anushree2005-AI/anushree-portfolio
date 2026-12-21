export type SkillId =
  | "python"
  | "machine-learning"
  | "computer-vision"
  | "nlp"
  | "generative-ai"
  | "api-development"
  | "tinyml-iot"
  | "prompt-engineering"
  | "rag-retrieval"
  | "model-evaluation";

export interface Skill {
  id: SkillId;
  name: string;
  shortName?: string;
  index: string;
  description: string;
  capability: string;
}

export const skills: Skill[] = [
  {
    id: "python",
    name: "Python",
    shortName: "Python",
    index: "01",
    description:
      "The working language across my data, machine learning and delivery projects.",
    capability:
      "Data processing with pandas and NumPy, model training with scikit-learn, and interfaces built with Flask or Streamlit.",
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    shortName: "ML",
    index: "02",
    description:
      "Classical models chosen for the shape of the problem, not for novelty.",
    capability:
      "TF-IDF and logistic regression for text classification, and Random Forest models for tabular and image data.",
  },
  {
    id: "computer-vision",
    name: "Computer Vision",
    shortName: "CV",
    index: "03",
    description:
      "Image preprocessing and recognition pipelines built around real input conditions.",
    capability:
      "OpenCV preprocessing, background detection, resizing and confidence analysis for handwritten digit recognition.",
  },
  {
    id: "nlp",
    name: "NLP",
    shortName: "NLP",
    index: "04",
    description:
      "Text systems that classify, retrieve and explain language at a practical scale.",
    capability:
      "Text cleaning, TF-IDF classification, VADER sentiment analysis and lexical retrieval for document question answering.",
  },
  {
    id: "generative-ai",
    name: "Generative AI",
    shortName: "Gen AI",
    index: "05",
    description:
      "Language interfaces with clear constraints, grounded context and honest answers.",
    capability:
      "Streaming chat and document-grounded question answering using hosted language models through the Groq API.",
  },
  {
    id: "api-development",
    name: "Interfaces & APIs",
    shortName: "APIs",
    index: "06",
    description:
      "The bridge between a model and the people or products that need it.",
    capability:
      "FastAPI services, Next.js route handlers, REST endpoints and browser-based tools that make models and data usable.",
  },
  {
    id: "tinyml-iot",
    name: "TinyML / IoT",
    shortName: "TinyML",
    index: "07",
    description:
      "Intelligence that runs where the data is created, not in a distant cloud.",
    capability:
      "Edge inference with TinyML, low-cost IoT sensors and microcontroller-driven alerts for real-world safety and environmental problems.",
  },
  {
    id: "prompt-engineering",
    name: "Prompt Engineering",
    shortName: "Prompts",
    index: "08",
    description:
      "Clear instructions and grounded context that keep AI answers useful and on scope.",
    capability:
      "System prompts, response constraints and context assembly for farming and document-grounded assistants.",
  },
  {
    id: "rag-retrieval",
    name: "RAG & Retrieval",
    shortName: "RAG",
    index: "09",
    description:
      "Answers grounded in documents and passages the system can actually point to.",
    capability:
      "Text chunking, TF-IDF and cosine-similarity retrieval, citation pass-through and answer scope limits.",
  },
  {
    id: "model-evaluation",
    name: "Model Evaluation",
    shortName: "Eval",
    index: "10",
    description:
      "Checking models on held-out data and reporting confidence, not just one demo result.",
    capability:
      "Held-out splits, confidence scores, feature analysis and error review for classical machine learning models.",
  },
];
