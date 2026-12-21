export interface ExperienceCertificate {
  label: string;
  file: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  highlights: string[];
  technologies: string[];
  certificate?: ExperienceCertificate;
}

export const experiences: ExperienceEntry[] = [
  {
    id: "mindmatrix",
    company: "MindMatrix",
    role: "Android Developer | Generative AI Intern",
    period: "February 2026 - May 2026",
    highlights: [
      "Built Pratham-Chikitsa, an offline-first emergency healthcare Android app (Kotlin, CameraX) with a CPR timer, SOS flow, first-aid guidance and an AI symptom-guidance chatbot covering heart attack, burns, choking, fractures and snake bites.",
      "Integrated Groq and OpenAI APIs behind a structured prompt design for the chatbot; implemented app architecture, navigation and runtime permissions.",
      "Used generative AI tools for code generation, debugging and documentation.",
    ],
    technologies: [
      "Kotlin",
      "CameraX",
      "Groq API",
      "OpenAI API",
      "Android",
    ],
    certificate: {
      label: "MindMatrix internship completion certificate",
      file: "/certificates/experience/mindmatrix-internship-certificate.pdf",
    },
  },
  {
    id: "uptoskills",
    company: "UptoSkills",
    role: "AI / Computer Vision Intern",
    period: "December 2025 - March 2026",
    highlights: [
      "Developed a real-time chain-snatching detection pipeline (YOLOv8 + ByteTrack + MediaPipe pose estimation); built a structured CSV logger extracting person IDs, bounding-box coordinates and movement data from CCTV video for downstream analysis.",
      "Wrote reusable Python pipeline modules for data cleaning, preprocessing and model training, improving model accuracy by 15%+ across 5 projects.",
    ],
    technologies: ["Python", "YOLOv8", "ByteTrack", "MediaPipe", "CSV"],
    certificate: {
      label: "UptoSkills internship completion certificate",
      file: "/certificates/experience/uptoskills-internship-certificate.pdf",
    },
  },
  {
    id: "cognifyz",
    company: "Cognifyz Technologies",
    role: "Machine Learning Intern",
    period: "October 2025 - November 2025",
    highlights: [
      "Delivered 3 end-to-end ML projects (regression and multi-class classification), each reaching 85%+ accuracy; benchmarked Logistic Regression, Decision Tree and Random Forest with F1-score, precision-recall and misclassification analysis.",
      "Pulled data with SQL across the 3 projects and wrote structured evaluation reports for each model.",
    ],
    technologies: [
      "SQL",
      "Logistic Regression",
      "Decision Tree",
      "Random Forest",
      "F1-score",
      "Precision-recall",
    ],
    certificate: {
      label: "Cognifyz Technologies internship completion certificate",
      file: "/certificates/experience/cognifyz-internship-certificate.pdf",
    },
  },
  {
    id: "dsedity",
    company: "Dsedity",
    role: "Data Analytics Intern",
    period: "July 2025 - November 2025",
    highlights: [
      "Cleaned and validated 5+ structured datasets with SQL (CTEs, window functions, joins) and Pandas ETL pipelines, cutting data preparation time by ~40%.",
      "Produced 3 stakeholder EDA reports (Matplotlib, Seaborn) surfacing trends and outliers; presented findings to non-technical stakeholders.",
    ],
    technologies: ["SQL", "Pandas", "ETL", "Matplotlib", "Seaborn"],
    certificate: {
      label: "Dsedity internship completion certificate",
      file: "/certificates/experience/dsedity-internship-certificate.pdf",
    },
  },
];
