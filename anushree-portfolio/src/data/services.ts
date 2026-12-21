export type ServiceTierId = "integrate" | "develop" | "engineer";

export interface ServiceEvidenceRef {
  id: string;
  angle: string;
}

export interface Service {
  id: string;
  name: string;
  summary: string;
  problem: string;
  solution: string;
  deliverables: string[];
  useCases: string[];
  technologies: string[];
  evidence: ServiceEvidenceRef[];
  scopeNote?: string;
}

export interface ServiceTier {
  id: ServiceTierId;
  index: string;
  label: string;
  status: string;
  description: string;
  services: Service[];
}

export interface ExperienceEvidence {
  id: string;
  title: string;
  context: string;
  summary: string;
  href: string;
  hrefLabel: string;
  tags: string[];
}

export const INQUIRY_EMAIL = "anushreeu04@gmail.com";

export const experienceEvidence: Record<string, ExperienceEvidence> = {
  "chain-snatching": {
    id: "chain-snatching",
    title: "Real-Time Chain-Snatching Detection System",
    context: "UptoSkills internship · AI / Computer Vision",
    summary:
      "Built a YOLOv8, ByteTrack and MediaPipe pipeline for real-time detection and person tracking, with CSV logs of person IDs, bounding boxes and movement data from CCTV video. No public screenshot is available for this internship project.",
    href: "#experience",
    hrefLabel: "VIEW EXPERIENCE",
    tags: ["YOLOv8", "ByteTrack", "MediaPipe", "Python"],
  },
  "cognifyz-ml": {
    id: "cognifyz-ml",
    title: "Machine Learning Project Series",
    context: "Cognifyz Technologies internship · Machine Learning",
    summary:
      "Delivered three end-to-end regression and classification projects, benchmarking Logistic Regression, Decision Tree and Random Forest with structured evaluation reports. Detailed project files are not public; this evidence comes from the verified experience record.",
    href: "#experience",
    hrefLabel: "VIEW EXPERIENCE",
    tags: ["Regression", "Classification", "Model evaluation"],
  },
  "dsedity-analytics": {
    id: "dsedity-analytics",
    title: "Data Analytics and ETL Work",
    context: "Dsedity internship · Data Analytics",
    summary:
      "Cleaned and validated structured datasets with SQL and Pandas ETL pipelines, and produced stakeholder EDA reports with Matplotlib and Seaborn. Detailed project files are not public; this evidence comes from the verified experience record.",
    href: "#experience",
    hrefLabel: "VIEW EXPERIENCE",
    tags: ["SQL", "Pandas", "ETL", "EDA"],
  },
};

export const serviceTiers: ServiceTier[] = [
  {
    id: "integrate",
    index: "01",
    label: "INTEGRATE",
    status: "AVAILABLE SERVICE",
    description:
      "Connect existing applications, automate repetitive tasks and introduce practical AI capabilities into your current workflow.",
    services: [
      {
        id: "ai-chatbot-integration",
        name: "AI Chatbot Integration",
        summary:
          "Add a focused assistant to an existing website or workflow, connected to the AI provider and knowledge sources that fit the job.",
        problem:
          "A general-purpose chatbot does not know your product, your documents or the questions your visitors actually ask.",
        solution:
          "Integrate a scoped assistant into the existing interface, using supported AI APIs, controlled prompts and document or FAQ context where appropriate.",
        deliverables: [
          "Chat interface matched to the existing site",
          "Supported AI API connection and environment configuration",
          "Prompt and response behavior scoped to the use case",
          "Document or FAQ context flow where suitable",
          "Loading, error and fallback states with setup notes",
        ],
        useCases: [
          "Customer support and FAQ assistants",
          "Document-informed product assistants",
          "Internal knowledge and workflow assistants",
        ],
        technologies: [
          "React",
          "TypeScript",
          "Python",
          "FastAPI",
          "Supported AI APIs",
        ],
        evidence: [
          {
            id: "agribot",
            angle:
              "Streaming chat interface, Groq-backed API route and a farming-specific assistant prompt.",
          },
          {
            id: "smart-doc-qa",
            angle:
              "Document ingestion, lightweight retrieval, grounded answers and source citations.",
          },
        ],
      },
      {
        id: "api-integration",
        name: "API Integration",
        summary:
          "Connect a website, service or automation to third-party and AI APIs with predictable request and error handling.",
        problem:
          "Useful data is often split across services, and ad-hoc requests break quietly when an API changes, slows down or returns an unexpected response.",
        solution:
          "Design and implement the connection layer: request shapes, authentication boundaries, error states and responses that the interface can actually use.",
        deliverables: [
          "API integration layer for the required providers",
          "Frontend or backend connection points",
          "Environment and secret-handling setup",
          "Typed response and error handling where applicable",
          "Integration notes and testing checklist",
        ],
        useCases: [
          "Connecting business tools to a website",
          "Adding AI capabilities through provider APIs",
          "Consolidating data from several services",
        ],
        technologies: [
          "TypeScript",
          "Python",
          "FastAPI",
          "REST APIs",
          "Third-party AI APIs",
        ],
        evidence: [
          {
            id: "n8n-popularity-engine",
            angle:
              "Collectors across several sources, a shared SQLite store and FastAPI endpoints for one normalized ranking.",
          },
          {
            id: "agribot",
            angle:
              "Server-side API route connecting the chat interface to a hosted language model with streaming responses.",
          },
        ],
      },
      {
        id: "python-automation",
        name: "Python Automation",
        summary:
          "Turn repetitive spreadsheet, file and reporting work into reliable Python scripts.",
        problem:
          "Manual copying, cleaning and formatting takes time, and the same steps can drift each time they are repeated by hand.",
        solution:
          "Map the current workflow, automate the repeatable steps and keep the output easy to inspect, rerun and adjust.",
        deliverables: [
          "Reusable Python automation scripts",
          "CSV, Excel and file processing",
          "Data cleaning and transformation steps",
          "Generated reports or structured outputs",
          "Run instructions and basic error handling",
        ],
        useCases: [
          "Spreadsheet cleanup, merging and validation",
          "File organization and recurring reports",
          "Repeated data preparation tasks",
        ],
        technologies: [
          "Python",
          "pandas",
          "CSV / Excel",
          "File and data workflows",
        ],
        evidence: [
          {
            id: "dsedity-analytics",
            angle:
              "SQL and Pandas ETL pipelines used to clean, validate and prepare structured datasets for analysis.",
          },
          {
            id: "n8n-popularity-engine",
            angle:
              "Scheduled data collection that normalizes evidence into a scored SQLite record for downstream use.",
          },
        ],
      },
      {
        id: "website-ai-feature-integration",
        name: "Website and AI Feature Integration",
        summary:
          "Add an AI-powered feature or focused frontend improvement to an existing business, portfolio or product website.",
        problem:
          "A useful capability only helps when it fits the existing interface, loads clearly and does not interrupt the visitor experience.",
        solution:
          "Integrate the feature into the current site with attention to layout, responsiveness, loading states and plain feedback when something fails.",
        deliverables: [
          "AI feature connected to the existing frontend",
          "Responsive interface and interaction states",
          "API-connected actions and error handling",
          "Accessibility and usability pass on the added feature",
          "Practical fixes within the agreed scope",
        ],
        useCases: [
          "Adding an assistant to a business website",
          "Embedding document Q&A into a service page",
          "Introducing API-backed interactive features",
        ],
        technologies: [
          "React",
          "TypeScript",
          "HTML / CSS",
          "AI APIs",
          "Responsive UI",
        ],
        evidence: [
          {
            id: "agribot",
            angle:
              "End-to-end web chat experience with starter prompts, theme persistence and a responsive layout.",
          },
          {
            id: "ecoimpact-scanner",
            angle:
              "Interactive visual interface with selectable layers, activity cards and lightweight browser transitions.",
          },
        ],
      },
    ],
  },
  {
    id: "develop",
    index: "02",
    label: "DEVELOP",
    status: "AVAILABLE SERVICE",
    description:
      "Build useful intelligent applications using machine learning, retrieval systems, computer vision and data-driven workflows.",
    services: [
      {
        id: "rag-document-assistants",
        name: "RAG-Based Document Assistants",
        summary:
          "Build a document assistant that answers questions from supplied material and shows where each answer came from.",
        problem:
          "Long documents take time to search, and general chatbots often answer without showing which source supports a claim.",
        solution:
          "Implement document ingestion, text extraction, chunking, retrieval, grounded prompting and source citations. Start with lightweight retrieval and scope a vector store only when the collection and use case justify it.",
        deliverables: [
          "PDF and text ingestion workflow",
          "Chunking and retrieval pipeline",
          "Upload and question-answering interface",
          "Source citations and fallback behavior",
          "Local setup and evaluation notes",
        ],
        useCases: [
          "Internal policy and handbook Q&A",
          "Research and study assistants",
          "Support knowledge base search",
        ],
        technologies: [
          "Next.js",
          "TypeScript",
          "Groq API",
          "pdf-parse",
          "Cosine similarity retrieval",
        ],
        evidence: [
          {
            id: "smart-doc-qa",
            angle:
              "PDF, TXT and Markdown upload, overlapping chunks, top-5 cosine retrieval, strict context-only prompting and citations.",
          },
        ],
        scopeNote:
          "The portfolio implementation is a lightweight RAG foundation using bag-of-words cosine retrieval, without OCR or a vector database. Larger corpora, scanned documents and advanced retrieval need a separate technical assessment.",
      },
      {
        id: "machine-learning-model-development",
        name: "Machine Learning Model Development",
        summary:
          "Build, evaluate and package supervised models around a clearly defined prediction problem.",
        problem:
          "Models are easy to train and hard to trust when preprocessing, evaluation and data assumptions are left unexplained.",
        solution:
          "Frame the prediction task, prepare the data, compare baselines, evaluate on held-out data and package a usable prediction workflow with its limitations documented.",
        deliverables: [
          "Data cleaning and exploratory analysis",
          "Preprocessing and feature pipeline",
          "Baseline and candidate models",
          "Evaluation report with relevant metrics",
          "Prediction script, notebook or small interface",
        ],
        useCases: [
          "Tabular classification and regression",
          "Prediction workflow prototypes",
          "Applied machine learning experiments",
        ],
        technologies: [
          "Python",
          "pandas",
          "scikit-learn",
          "SQL",
          "Matplotlib / Seaborn",
        ],
        evidence: [
          {
            id: "cognifyz-ml",
            angle:
              "Applied model building and evaluation across regression and classification tasks.",
          },
          {
            id: "croptimizer",
            angle:
              "Random Forest pipeline with soil inputs and a browser interface for crop and fertilizer guidance.",
          },
        ],
      },
      {
        id: "computer-vision",
        name: "Computer Vision",
        summary:
          "Develop computer vision pipelines for image classification, detection, tracking and video-based analysis.",
        problem:
          "Visual data is high-volume and difficult to turn into reliable, inspectable events without a deliberate pipeline.",
        solution:
          "Build and evaluate a vision workflow around the image or video input, covering preprocessing, inference and structured output.",
        deliverables: [
          "Image or video preprocessing pipeline",
          "Detection, classification or tracking workflow as scoped",
          "Structured logs or events from visual data",
          "Evaluation notes and known limitations",
          "Reusable Python modules",
        ],
        useCases: [
          "Object detection prototypes",
          "Video event logging",
          "Image classification workflows",
        ],
        technologies: [
          "Python",
          "OpenCV",
          "YOLOv8",
          "ByteTrack",
          "MediaPipe",
        ],
        evidence: [
          {
            id: "chain-snatching",
            angle:
              "Built to turn raw CCTV video into structured tracking data for downstream analysis.",
          },
          {
            id: "mnist-digit-recognition",
            angle:
              "OpenCV preprocessing, a lightweight Random Forest classifier, confidence scores and processed-image previews.",
          },
        ],
      },
      {
        id: "data-analytics",
        name: "Data Analytics",
        summary:
          "Clean, query and visualize data so trends, outliers and decisions are easier to see and explain.",
        problem:
          "Raw data hides patterns, and inconsistent reports make it harder to agree on what the numbers actually say.",
        solution:
          "Prepare and validate datasets, analyze them with SQL and Pandas, create clear visual summaries and explain the findings and caveats in plain language.",
        deliverables: [
          "Data cleaning and validation",
          "SQL queries and Pandas analysis",
          "Visual summaries and key findings",
          "Stakeholder-ready report or dashboard prototype",
          "Documented assumptions and data caveats",
        ],
        useCases: [
          "Business data exploration",
          "Survey and operational analysis",
          "Research dataset reporting",
        ],
        technologies: [
          "SQL",
          "Python",
          "pandas",
          "Matplotlib",
          "Seaborn",
        ],
        evidence: [
          {
            id: "dsedity-analytics",
            angle:
              "Hands-on work with structured datasets and stakeholder-facing reporting.",
          },
          {
            id: "n8n-popularity-engine",
            angle:
              "Normalizing engagement signals from several sources into one ranking, stored in SQLite and exposed for reporting.",
          },
        ],
      },
      {
        id: "ai-powered-web-applications",
        name: "AI-Powered Web Applications",
        summary:
          "Build AI-enabled web applications from the interface through backend and model integration.",
        problem:
          "An AI capability becomes useful only when the interface, backend and model connection work together as one understandable product.",
        solution:
          "Combine frontend, backend endpoints and AI services into a coherent application with clear states and a maintainable structure.",
        deliverables: [
          "Responsive React or Next.js interface",
          "Backend endpoints or API routes",
          "AI model or API integration",
          "Data storage or file handling as scoped",
          "Local setup and deployment notes",
        ],
        useCases: [
          "AI tools and internal applications",
          "Document Q&A products",
          "Data-driven web applications",
        ],
        technologies: [
          "React",
          "Next.js",
          "TypeScript",
          "Python",
          "FastAPI",
          "AI APIs",
        ],
        evidence: [
          {
            id: "agribot",
            angle:
              "Next.js chat product with a streaming API route, scoped prompt and live deployment.",
          },
          {
            id: "n8n-popularity-engine",
            angle:
              "Collection pipeline, SQLite storage, FastAPI ranking endpoints and a Streamlit dashboard.",
          },
        ],
      },
    ],
  },
  {
    id: "engineer",
    index: "03",
    label: "ENGINEER",
    status: "SPECIALIZED SOLUTION",
    description:
      "Explore more specialized intelligent systems that combine AI models, application development, automation and embedded intelligence.",
    services: [
      {
        id: "custom-ai-assistants",
        name: "Custom AI Assistants",
        summary:
          "Design a task-specific assistant around a defined workflow, audience and set of tools or knowledge sources.",
        problem:
          "Off-the-shelf assistants are often too generic or disconnected from the task, data and tooling the work actually requires.",
        solution:
          "Define the assistant's scope, interaction model and knowledge or tool connections, then build the assistant and interface around that specification.",
        deliverables: [
          "Assistant requirements and scope",
          "System prompts and response behavior",
          "External API or retrieval connections as scoped",
          "Custom chat interface",
          "Guardrails, fallback behavior and handoff notes",
        ],
        useCases: [
          "Domain-specific knowledge assistants",
          "Workflow and tool-connected assistants",
          "Internal support assistants",
        ],
        technologies: [
          "Python",
          "TypeScript",
          "AI APIs",
          "Retrieval pipelines",
          "Tool / API integration",
        ],
        evidence: [
          {
            id: "agribot",
            angle:
              "Assistant scoped to farming topics, with a defined response format, out-of-scope refusal behavior and starter prompts.",
          },
          {
            id: "smart-doc-qa",
            angle:
              "Assistant grounded in uploaded documents, with strict context-only prompting and source citations.",
          },
        ],
        scopeNote:
          "Assistants that depend on private data, regulated decisions or production integrations need a technical and risk assessment before implementation.",
      },
      {
        id: "advanced-rag-applications",
        name: "Advanced RAG Applications",
        summary:
          "Design more capable retrieval-augmented assistants with stronger ingestion, retrieval and evaluation for larger or more complex document collections.",
        problem:
          "Basic document search starts to struggle when collections grow, formats vary or answers need stronger retrieval quality and evidence.",
        solution:
          "Assess the corpus, plan a document pipeline, add vector retrieval and ranking where justified, and evaluate whether answers remain grounded.",
        deliverables: [
          "Document ingestion and preprocessing plan",
          "Vector database integration as scoped",
          "Chunking and retrieval strategy",
          "Retrieval evaluation and answer testing",
          "Application integration and operating notes",
        ],
        useCases: [
          "Large knowledge-base assistants",
          "Multi-document research workflows",
          "Teams needing scalable, source-grounded search",
        ],
        technologies: [
          "Python",
          "Vector databases",
          "Embeddings",
          "RAG evaluation",
          "LLM APIs",
        ],
        evidence: [
          {
            id: "smart-doc-qa",
            angle:
              "A working retrieval foundation with chunking, retrieval, grounded prompting and citations to build from.",
          },
        ],
        scopeNote:
          "Advanced retrieval, including OCR, vector databases, reranking and benchmarking, is a specialized scope. The portfolio's Smart Doc QA is a lightweight RAG foundation, not a vector-database deployment.",
      },
      {
        id: "end-to-end-ai-products",
        name: "End-to-End AI Products",
        summary:
          "Take an AI product from interface design through backend, model integration, storage and deployment.",
        problem:
          "A model alone is not a product. Value appears when the interface, backend, data flow and deployment path work together.",
        solution:
          "Define the product boundary, build the user-facing experience, connect the backend and AI layer, add storage where needed and prepare the deployment path.",
        deliverables: [
          "Product scope and architecture plan",
          "Frontend experience",
          "Backend and AI integration",
          "Database and storage layer as required",
          "Deployment setup and operating notes",
        ],
        useCases: [
          "New AI tools and internal platforms",
          "Document intelligence products",
          "ML-backed web applications",
        ],
        technologies: [
          "React",
          "Next.js",
          "TypeScript",
          "Python",
          "FastAPI",
          "PostgreSQL",
        ],
        evidence: [
          {
            id: "agribot",
            angle:
              "Complete web product with interface, streaming API route, prompt scoping, theme persistence and live deployment.",
          },
          {
            id: "n8n-popularity-engine",
            angle:
              "End-to-end data product spanning collection, scoring, database storage, API and dashboard layers.",
          },
        ],
        scopeNote:
          "Production products require infrastructure, security, observability and maintenance planning in addition to feature development. Scope and responsibilities are agreed before work begins.",
      },
      {
        id: "advanced-computer-vision-systems",
        name: "Advanced Computer Vision Systems",
        summary:
          "Engineer more complete video and image analysis systems, from data pipeline to usable alerts or application integration.",
        problem:
          "Real visual environments are messier than demos, and detection alone rarely produces an event that a person can act on.",
        solution:
          "Start with the data and operating constraints, then design detection, tracking, event logic, evaluation and integration for the target environment.",
        deliverables: [
          "Feasibility and data assessment",
          "Detection and tracking pipeline",
          "Structured event and logging layer",
          "Evaluation and failure-case review",
          "Integration plan or prototype interface",
        ],
        useCases: [
          "Video analytics research prototypes",
          "Safety and monitoring pilots",
          "Visual inspection workflows",
        ],
        technologies: [
          "Python",
          "YOLOv8",
          "ByteTrack",
          "OpenCV",
          "MediaPipe",
        ],
        evidence: [
          {
            id: "chain-snatching",
            angle:
              "A detection-to-tracking example with structured event logging for downstream analysis.",
          },
          {
            id: "intersection-alert",
            angle:
              "Student research prototype selected for KSCST 49th Series, using edge vision to classify approaching vehicles and trigger a local warning.",
          },
        ],
        scopeNote:
          "Real-world deployments depend on camera quality, environment, privacy requirements and evaluation data. Commercial or regulated use needs a detailed assessment.",
      },
      {
        id: "edge-ai-tinyml-prototypes",
        name: "Edge AI and TinyML Prototypes",
        summary:
          "Explore compact AI prototypes for edge devices where bandwidth, latency or connectivity make cloud inference impractical.",
        problem:
          "Some environments cannot depend on a stable connection or tolerate the delay of sending data to the cloud.",
        solution:
          "Evaluate the device, sensor and latency requirements, then scope a compact model and prototype that runs locally on the target hardware.",
        deliverables: [
          "Hardware and feasibility assessment",
          "Dataset and model selection plan",
          "Quantized or lightweight model prototype",
          "Edge inference integration",
          "Prototype test notes and limitation summary",
        ],
        useCases: [
          "Microcontroller-based classification prototypes",
          "Local alert systems",
          "Sensor-driven intelligent devices",
        ],
        technologies: [
          "TinyML",
          "ESP32-CAM",
          "MobileNetV2",
          "Edge inference",
        ],
        evidence: [
          {
            id: "intersection-alert",
            angle:
              "Student project selected for the KSCST 49th Series Student Projects Programme, 2025-26. ESP32-CAM prototype with quantized MobileNetV2 for on-device vehicle classification. Not a commercial deployment.",
          },
        ],
        scopeNote:
          "Edge AI work depends on hardware, sensors, data and power constraints. The Intersection Alert System is a student research prototype, not a commercial deployment.",
      },
    ],
  },
];

export function findService(serviceId: string) {
  for (const tier of serviceTiers) {
    const service = tier.services.find((entry) => entry.id === serviceId);
    if (service) return { tier, service };
  }
  return null;
}
