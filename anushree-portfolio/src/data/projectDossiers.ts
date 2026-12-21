import type { ProjectScreenshot } from "./projects";

export interface ProjectDossier {
  role: string;
  context: string;
  problem: string;
  objectives: string[];
  features: string[];
  contribution: string;
  verification: string;
  screenshots?: ProjectScreenshot[];
}

export const projectDossiers: Record<string, ProjectDossier> = {
  "intersection-alert": {
    role: "Team project · first author on the IRJET paper",
    context: "KSCST 49th Series · 2025-26",
    problem:
      "Blind corners and mixed traffic make rural and semi-urban intersections hard to read. Cloud-dependent alerts become unreliable when connectivity is weak.",
    objectives: [
      "Detect approaching vehicles without relying on cloud inference.",
      "Run a compact detection model on a microcontroller-class edge device.",
      "Trigger a local warning before a collision risk becomes critical.",
      "Reduce nuisance alerts caused by irrelevant motion and noise.",
    ],
    features: [
      "ESP32-CAM captures the approach while TinyML inference runs on-device.",
      "Quantized MobileNetV2 handles vehicle classification at the edge.",
      "A local display and buzzer warn drivers in the intersection.",
      "Gaussian-mixture fallback and first-come-first-served handling reduce false triggers.",
    ],
    contribution:
      "Team project across hardware, edge inference and alert logic. Anushree is first author on the IRJET paper; the repository does not expose an individual commit split.",
    verification:
      "IRJET paper and KSCST listing. Paper reports 99.6% validation accuracy, approximately 40 ms inference and 0.30 to 0.45 s response.",
    screenshots: [
      {
        src: "/projects/intersection/system-design.png",
        alt: "System architecture diagram for the Intersection Alert System",
        label: "System design",
        fit: "contain",
      },
      {
        src: "/projects/intersection/prototype.png",
        alt: "Prototype hardware layout for the Intersection Alert System",
        label: "Prototype",
        fit: "contain",
      },
      {
        src: "/projects/intersection/training-graphs.png",
        alt: "Training and validation graphs from the Intersection Alert System paper",
        label: "Training graphs",
        fit: "contain",
      },
    ],
  },
  agribot: {
    role: "Design and build",
    context: "Live on Vercel",
    problem:
      "General chatbots give farming advice that is not grounded in Indian crops, soils, seasons or local practice.",
    objectives: [
      "Provide a focused farming advisor in plain language.",
      "Stream answers so the conversation feels immediate.",
      "Keep the assistant inside agriculture and refuse unrelated requests.",
      "Cover crops, soil, fertilizer, pests and irrigation.",
    ],
    features: [
      "Streaming chat built with the Vercel AI SDK and a Groq-hosted model.",
      "A six-part response format keeps guidance practical and scannable.",
      "Out-of-scope refusal behavior is defined in the system prompt.",
      "Starter questions, theme persistence and a responsive chat layout.",
      "Live deployment with a dedicated API route.",
    ],
    contribution:
      "Built the Next.js interface, streaming API route, theme persistence and the farming-only system prompt.",
    verification:
      "Repository and live deployment inspected. The README's Llama 3.3 label is stale; the API route uses openai/gpt-oss-120b.",
    screenshots: [
      {
        src: "/projects/agribot/landing.jpg",
        alt: "AgroBot landing page with a green field-inspired interface",
        label: "Landing",
      },
      {
        src: "/projects/agribot/chat.jpg",
        alt: "AgroBot chat screen with starter prompt and message input",
        label: "Chat screen",
      },
    ],
  },
  "water-footprint": {
    role: "Design and build",
    context: "Static site · GitHub Pages",
    problem:
      "People rarely see how small daily habits add up to a large water footprint, and most calculators stop at a single number.",
    objectives: [
      "Estimate direct household water use from a few inputs.",
      "Compare the result with a 135-litre daily baseline.",
      "Add an indirect food footprint to the direct total.",
      "Run entirely in the browser without a backend.",
    ],
    features: [
      "Inputs for household size, shower time, flushes, laundry, dishwashing and garden watering.",
      "Immediate usage and efficiency readouts as the form changes.",
      "Food footprint inputs add an indirect water estimate.",
      "Static deployment with no account or server dependency.",
    ],
    contribution:
      "Built the calculator interface, water-use formulas, comparison logic and GitHub Pages deployment.",
    verification:
      "Live build tested. Direct calculation works; chart rendering throws a setOption error, so the food and donut charts are not presented as working.",
    screenshots: [
      {
        src: "/projects/water-footprint/calculator.jpg",
        alt: "Water Footprint calculator with household inputs and efficiency bars",
        label: "Live calculator",
      },
    ],
  },
  "ecoimpact-scanner": {
    role: "Design and build",
    context: "Live on Vercel",
    problem:
      "Environmental data is often abstract. Awareness tools rarely let people compare pollution, deforestation and temperature stress in one view.",
    objectives: [
      "Make three environmental stress layers easy to compare.",
      "Use a visual globe instead of a dashboard of charts.",
      "Keep the experience lightweight and browser-only.",
    ],
    features: [
      "Rotating Earth hero with three selectable overlays.",
      "Pollution, deforestation and temperature-stress activity cards.",
      "CSS animation and IntersectionObserver-driven transitions.",
      "Layers are explicitly simulated, not live environmental measurements.",
    ],
    contribution:
      "Built the visual concept, layered globe interaction, activity cards and static deployment.",
    verification:
      "Live build inspected. The GitHub repository contains an older Flask version; the deployed static source is not in the repository.",
    screenshots: [
      {
        src: "/projects/ecoimpact/pollution-layer.jpg",
        alt: "Eco Impact Scanner hero with the simulated global pollution layer active",
        label: "Pollution layer",
      },
      {
        src: "/projects/ecoimpact/deforestation-layer.jpg",
        alt: "Eco Impact Scanner hero with the simulated deforestation layer active",
        label: "Deforestation",
      },
      {
        src: "/projects/ecoimpact/temperature-layer.jpg",
        alt: "Eco Impact Scanner hero with the simulated temperature stress layer active",
        label: "Temperature stress",
      },
      {
        src: "/projects/ecoimpact/project-activities.jpg",
        alt: "Eco Impact Scanner activity cards for the three environmental layers",
        label: "Project activities",
      },
    ],
  },
  croptimizer: {
    role: "Design and build",
    context: "Flask application",
    problem:
      "Crop and fertilizer decisions depend on soil conditions that are usually spread across separate readings and references.",
    objectives: [
      "Recommend a crop from soil color, N-P-K levels and pH.",
      "Return a fertilizer lookup for the predicted crop.",
      "Expose the model through a simple browser interface.",
    ],
    features: [
      "Random Forest pipeline with one-hot encoded categorical inputs.",
      "Fallback training when the saved pipeline is unavailable.",
      "Nine crop descriptions and a fertilizer lookup.",
      "Browser form with a downloadable recommendation report.",
    ],
    contribution:
      "Built the data pipeline, Flask endpoints, crop and fertilizer lookup and browser interface.",
    verification:
      "Repository inspected. No README or committed evaluation metrics; template marketing claims are not treated as verified results.",
  },
  "pratham-chikitsa": {
    role: "Android build",
    context: "Offline-first Android app",
    problem:
      "Rural and low-network settings may not have fast access to first-aid guidance or emergency contacts.",
    objectives: [
      "Provide offline first-aid steps for common emergencies.",
      "Make emergency calling reachable in one tap.",
      "Add a CPR timing aid and symptom guidance.",
    ],
    features: [
      "13 emergency cards covering burns, choking, fractures, snake bites and more.",
      "SOS action dials 108 directly.",
      "CPR timer with countdown and vibration.",
      "CameraX symptom screen, currently using mocked detection.",
      "Healthcare chatbot with 13 symptom branches plus greeting and fallback.",
    ],
    contribution:
      "Built the Android flows, emergency content, CPR timer, SOS intent and chatbot logic.",
    verification:
      "Source inspected. Camera detection is mocked; the README lists real AI integration as future work.",
  },
  "smart-doc-qa": {
    role: "Design and build",
    context: "Local Next.js build",
    problem:
      "Long documents take time to search, and general chatbots answer without showing where a claim came from.",
    objectives: [
      "Answer questions from a user-uploaded document.",
      "Ground every answer in retrieved passages.",
      "Show source citations alongside the response.",
    ],
    features: [
      "PDF, TXT and Markdown upload.",
      "400-character chunks with 80-character overlap.",
      "Top-5 bag-of-words cosine retrieval.",
      "Strict context-only prompt with source citations.",
      "Streaming Groq responses.",
    ],
    contribution:
      "Built the Next.js interface, upload and parsing route, chunking and retrieval pipeline, prompt and citation flow.",
    verification:
      "Local source and running build inspected. No public repository or demo; no OCR or vector database.",
    screenshots: [
      {
        src: "/projects/smart-doc-qa/upload-screen.jpg",
        alt: "Smart Doc QA upload screen branded DocMind with a document prompt",
        label: "Upload screen",
      },
    ],
  },
  "fake-news-predictor": {
    role: "Design and build",
    context: "Flask and scikit-learn",
    problem:
      "Readers need a quick signal on whether a news article is credible, but complex models can hide simple failure modes.",
    objectives: [
      "Classify articles as real or fake.",
      "Keep the model small and inspectable.",
      "Serve predictions through a focused interface.",
    ],
    features: [
      "TF-IDF features with a Logistic Regression classifier.",
      "NLTK cleaning, stopword removal and Porter stemming.",
      "Single-article form with a sample input.",
      "Flask interface.",
    ],
    contribution:
      "Built the preprocessing pipeline, training script, model artifacts and Flask interface.",
    verification:
      "Repository inspected. Dataset CSVs are not committed; the app expects models in a different directory than the checked-in artifacts. No accuracy metric is committed.",
  },
  "mnist-digit-recognition": {
    role: "Design and build",
    context: "Streamlit application",
    problem:
      "Handwritten digit recognition is a useful test of image preprocessing, not just model accuracy.",
    objectives: [
      "Classify uploaded handwritten digits.",
      "Handle inverted backgrounds.",
      "Show per-digit confidence.",
    ],
    features: [
      "OpenCV resize, inversion check, normalization and blur.",
      "100-tree Random Forest with depth and leaf limits.",
      "Original and processed image previews.",
      "Confidence scores for all ten digits.",
    ],
    contribution:
      "Built the Streamlit app, image preprocessing, model training and confidence display.",
    verification:
      "Source inspected. The README command is stale; the app file is mnit.py. No fixed accuracy claim is committed.",
  },
  "wine-quality-predictor": {
    role: "Design and build",
    context: "UCI red-wine dataset",
    problem:
      "Wine quality depends on many chemical measurements that are hard to compare by eye.",
    objectives: [
      "Classify red-wine quality from physicochemical features.",
      "Document data cleaning and feature analysis.",
      "Expose the model through an interactive form.",
    ],
    features: [
      "UCI red-wine dataset with 1,599 samples and 11 features.",
      "StandardScaler plus Random Forest pipeline.",
      "Cleaning, feature analysis and held-out evaluation scripts.",
      "Eleven-field prediction form.",
    ],
    contribution:
      "Built the data analysis, model pipeline, evaluation scripts and prediction form.",
    verification:
      "Repository inspected. README reports about 67%; evaluation code and the saved model differ, so the saved-model score is unverified.",
  },
  "movie-sentiment-analysis": {
    role: "Design and build",
    context: "Flask and VADER",
    problem:
      "A review's star rating hides whether it is angry, fearful, joyful or simply mixed.",
    objectives: [
      "Surface sentiment and emotion in movie reviews.",
      "Show sentence-level scores.",
      "Add genre cues from review language.",
    ],
    features: [
      "VADER sentiment with custom positive and negative dictionaries.",
      "Six emotion groups and seven genre indicators.",
      "Sentence-level sentiment breakdown.",
      "Keyword metrics and a Flask interface.",
    ],
    contribution:
      "Built the VADER analysis pipeline, custom dictionaries, emotion and genre mapping and Flask interface.",
    verification:
      "Source inspected. No benchmark, dataset evaluation or live demo.",
  },
  "n8n-popularity-engine": {
    role: "Design and build",
    context: "Data pipeline and dashboard",
    problem:
      "Popularity across YouTube, forums and search trends is split across incompatible metrics.",
    objectives: [
      "Collect engagement signals from several sources.",
      "Normalize them into one comparable score.",
      "Store, expose and visualize the ranking.",
    ],
    features: [
      "YouTube, Discourse and Google Trends collectors.",
      "SQLite storage through SQLAlchemy.",
      "FastAPI ranking endpoints and a Streamlit dashboard.",
      "GitHub Actions collection at 02:00 UTC.",
    ],
    contribution:
      "Built the collectors, scoring model, database schema, API, dashboard and scheduled workflow.",
    verification:
      "Repository inspected. The live Streamlit shell loads but its API returns 404; the deployed dashboard is not presented as working.",
  },
};
