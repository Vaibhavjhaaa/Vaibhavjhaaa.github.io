/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION FILE (Single Source of Truth)
 * ============================================================================
 * Edit the values below to personalize your portfolio and resume.
 * Both index.html and resume.html automatically read from this file.
 */

// window.PORTFOLIO_DATA = {
//   profile: {
//     // [Edit Here] Your name & short initials for the logo badge
//     name: "Jha Vaibhav Adityanath",
//     initials: "JAVA",
//     headline: "Data Scientist & AI Engineer",
//     statusText: "Open to AI Engineer & ML Roles",
//     location: "Bengaluru, India • Remote Friendly",
//     email: "vaibhav jha.ai@example.com",

//     // Optional: Put your profile photo in assets/ (e.g., "assets/profile.jpg")
//     // Leave as "" to display the stylish initials badge.
//     avatarImage: "",

//     // Optional: Put your PDF resume in assets/ (e.g., "assets/Aarav_Sharma_CV.pdf")
//     // Leave as "" to use the built-in printable CV page (resume.html).
//     customResumePdf: "",

//     // Animated typing roles in the hero section
//     typedRoles: [
//       "Production LLM & RAG Systems",
//       "Scalable ML Pipelines",
//       "Computer Vision Models",
//       "Data-Driven AI Products",
//     ],

//     tagline:
//       "I design, train, and deploy end-to-end machine learning and generative AI systems—from exploratory modeling and fine-tuning to low-latency inference in production.",

//     // Console card metadata (top-right card in Hero)
//     consoleTitle: "model-card://aarav-sharma-ai",
//     currentFocus: "Agentic RAG & vLLM Serving",
//     experienceLevel: "3+ Years Production ML",
//     availability: "Immediate / 30 Days",
//     domains: [
//       "LLMs & RAG",
//       "Deep Learning",
//       "MLOps & Serving",
//       "NLP & Search",
//       "Predictive Analytics",
//     ],
//   },

//   // 4 Key metrics shown below the Hero section
//   stats: [
//     { value: "14+", label: "ML & AI Models Shipped" },
//     { value: "42%", label: "Avg. Inference Cost Reduction" },
//     { value: "<160ms", label: "p95 RAG Retrieval Latency" },
//     { value: "99.9%", label: "Pipeline Uptime in Production" },
//   ],

//   // About section paragraphs & highlight cards
//   about: {
//     paragraphs: [
//       "I am a Data Scientist and AI Engineer focused on taking machine learning systems out of notebooks and into reliable, measurable production environments.",
//       "Over the past few years, I have built hybrid semantic search engines, fine-tuned domain-specific open-weight LLMs with QLoRA, and engineered streaming feature pipelines processing millions of daily events.",
//       "My workflow prioritizes clean data contracts, automated evaluation harnesses (RAGAS, human-in-the-loop benchmarks), and pragmatic model serving with strict latency and cost budgets.",
//     ],
//     highlights: [
//       { label: "PRIMARY STACK", value: "Python • PyTorch • FastAPI" },
//       { label: "GENAI & AGENTS", value: "LangGraph • vLLM • pgvector" },
//       { label: "DATA & MLOPS", value: "Spark • Docker • MLflow" },
//       { label: "OPEN TO", value: "Full-Time & AI Consulting" },
//     ],
//     pillars: [
//       {
//         num: "01",
//         title: "Evaluation-Driven AI",
//         desc: "Every prompt, retriever, and fine-tuned checkpoint is gated by reproducible offline eval datasets before shipping.",
//       },
//       {
//         num: "02",
//         title: "Latency & Cost Aware",
//         desc: "Quantization (AWQ/GGUF), semantic caching, and smart model routing keep inference fast without burning GPU budgets.",
//       },
//       {
//         num: "03",
//         title: "Full-Stack Ownership",
//         desc: "Comfortable owning data ingestion, feature stores, model training, FastAPI microservices, and observability dashboards.",
//       },
//     ],
//   },

//   // Skills Matrix (4 Bento Cards)
//   skills: [
//     {
//       title: "Machine Learning & Deep Learning",
//       description: "Classical ML, deep neural architectures, and statistical modeling.",
//       icon: "brain",
//       items: [
//         { name: "PyTorch", tier: "Core" },
//         { name: "Scikit-learn", tier: "Core" },
//         { name: "XGBoost / LightGBM", tier: "Core" },
//         { name: "Transformers (HF)", tier: "Core" },
//         { name: "PyTorch Lightning" },
//         { name: "OpenCV & YOLOv8" },
//         { name: "SHAP & Explainability" },
//         { name: "Bayesian Optimization" },
//       ],
//     },
//     {
//       title: "LLMs, GenAI & Agentic Systems",
//       description: "Retrieval pipelines, fine-tuning, and structured agent workflows.",
//       icon: "sparkles",
//       items: [
//         { name: "LangGraph / LangChain", tier: "Core" },
//         { name: "Hybrid RAG & Reranking", tier: "Core" },
//         { name: "vLLM & TensorRT-LLM", tier: "Prod" },
//         { name: "LoRA / QLoRA Fine-Tuning" },
//         { name: "pgvector / Qdrant / FAISS" },
//         { name: "RAGAS & Eval Harnesses" },
//         { name: "Structured Outputs & Tools" },
//       ],
//     },
//     {
//       title: "Data Engineering & MLOps",
//       description: "Reproducible training, orchestration, and scalable serving.",
//       icon: "layers",
//       items: [
//         { name: "Apache Spark", tier: "Core" },
//         { name: "Docker & Kubernetes", tier: "Core" },
//         { name: "MLflow & W&B", tier: "Prod" },
//         { name: "Apache Airflow" },
//         { name: "Kafka Streaming" },
//         { name: "ONNX Runtime" },
//         { name: "Prometheus & Grafana" },
//         { name: "CI/CD for ML" },
//       ],
//     },
//     {
//       title: "Languages, APIs & Cloud",
//       description: "Production backend services, databases, and cloud GPU infra.",
//       icon: "terminal",
//       items: [
//         { name: "Python", tier: "Core" },
//         { name: "SQL (PostgreSQL)", tier: "Core" },
//         { name: "FastAPI & AsyncIO", tier: "Prod" },
//         { name: "AWS (SageMaker, EC2, S3)" },
//         { name: "GCP (Vertex AI, BigQuery)" },
//         { name: "Redis Semantic Cache" },
//         { name: "Git & Linux" },
//       ],
//     },
//   ],

//   // Featured AI & Data Science Projects
//   projects: [
//     {
//       id: "documind-rag",
//       title: "DocuMind: Hybrid Enterprise RAG Engine",
//       category: "GenAI & LLMs",
//       year: "2026",
//       accent: "cyan",
//       summary:
//         "Multi-tenant citation-grounded Q&A system combining dense embeddings, BM25 sparse retrieval, and cross-encoder reranking over 250K+ technical PDFs.",
//       metrics: [
//         { value: "93.4%", label: "Answer Faithfulness" },
//         { value: "145ms", label: "p95 Retrieval Time" },
//       ],
//       tags: ["Python", "Qdrant", "BGE-Reranker", "vLLM", "FastAPI"],
//       problem:
//         "Enterprise engineering teams wasted hours searching across fragmented PDF manuals, RFCs, and compliance docs where naive vector search hallucinated version numbers and missed exact part codes.",
//       architecture:
//         "Built a layout-aware PDF ingestion pipeline with semantic chunking, indexed dense + sparse (SPLADE/BM25) vectors in Qdrant, applied reciprocal rank fusion with a cross-encoder reranker, and served Llama-3-8B-Instruct via vLLM with strict inline citation checks.",
//       results:
//         "Achieved 93.4% faithfulness on a 400-question RAGAS evaluation suite, cut p95 retrieval latency to 145ms via Redis semantic caching, and reduced per-query inference cost by 58% compared to closed frontier APIs.",
//       githubUrl: "https://github.com/your-username/documind-hybrid-rag",
//       demoUrl: "https://example.com/documind-demo",
//     },
//     {
//       id: "support-copilot-qlora",
//       title: "Domain-Adapted Support Copilot (QLoRA)",
//       category: "GenAI & LLMs",
//       year: "2025",
//       accent: "indigo",
//       summary:
//         "Fine-tuned an open-weight 7B model on 80K anonymized support tickets for automated triage, intent routing, and draft resolution generation.",
//       metrics: [
//         { value: "91.8%", label: "Routing Macro-F1" },
//         { value: "-46%", label: "Avg. Handle Time" },
//       ],
//       tags: ["PyTorch", "PEFT / QLoRA", "Hugging Face", "AWQ", "W&B"],
//       problem:
//         "Zero-shot prompting on general LLMs struggled with domain-specific billing codes and strict JSON tool-call schemas while exceeding monthly API cost targets.",
//       architecture:
//         "Curated and PII-scrubbed 80K historical tickets, trained a 4-bit QLoRA adapter on Mistral-7B using DPO alignment on agent edits, quantized to AWQ for single-L4 GPU deployment behind an async batching API.",
//       results:
//         "Improved intent classification Macro-F1 from 78.2% to 91.8%, cut average ticket handle time by 46% in shadow-to-live rollout, and kept GPU hosting under $380/month.",
//       githubUrl: "https://github.com/your-username/support-copilot-qlora",
//       demoUrl: "",
//     },
//     {
//       id: "pcb-defect-vision",
//       title: "Real-Time PCB Defect Inspection Pipeline",
//       category: "Computer Vision",
//       year: "2025",
//       accent: "emerald",
//       summary:
//         "Edge-ready visual quality inspection system detecting micro-solder bridges and missing components at 60 FPS on factory line camera feeds.",
//       metrics: [
//         { value: "97.6%", label: "mAP@0.5 Score" },
//         { value: "14ms", label: "TensorRT Latency" },
//       ],
//       tags: ["YOLOv8", "TensorRT", "ONNX", "OpenCV", "Triton"],
//       problem:
//         "Manual optical inspection missed tiny solder anomalies under varying lighting conditions, creating costly downstream hardware returns.",
//       architecture:
//         "Applied synthetic defect augmentation (CutPaste & lighting jitter), trained a custom YOLOv8-M detector with focal loss for rare defects, and exported to FP16 TensorRT engines running on edge Jetson Orin nodes.",
//       results:
//         "Reached 97.6% mAP@0.5 with a <0.4% false-escape rate at 14ms per frame, automatically flagging defective boards for human verification.",
//       githubUrl: "https://github.com/your-username/pcb-defect-vision",
//       demoUrl: "",
//     },
//     {
//       id: "churn-propensity-mlops",
//       title: "Streaming Churn & Uplift Scoring Platform",
//       category: "Predictive ML",
//       year: "2025",
//       accent: "cyan",
//       summary:
//         "End-to-end churn propensity and uplift modeling platform scoring 1.2M SaaS user sessions daily with SHAP explainability for retention teams.",
//       metrics: [
//         { value: "0.89", label: "ROC-AUC (Out-of-Time)" },
//         { value: "+18%", label: "Retention Campaign ROI" },
//       ],
//       tags: ["XGBoost", "SHAP", "Apache Spark", "Airflow", "MLflow"],
//       problem:
//         "Retention offers were sent indiscriminately to all inactive accounts, wasting discount budgets on users who would have renewed anyway.",
//       architecture:
//         "Built Spark rolling-window behavioral features with strict point-in-time joins to eliminate data leakage, trained calibrated LightGBM + T-Learner uplift models tracked in MLflow, and surfaced per-user SHAP drivers to CRM.",
//       results:
//         "Achieved 0.89 out-of-time ROC-AUC, lifted targeted retention campaign ROI by 18%, and automated weekly drift checks (PSI/KS) via Airflow alerts.",
//       githubUrl: "https://github.com/your-username/churn-uplift-mlops",
//       demoUrl: "",
//     },
//     {
//       id: "realtime-fraud-feature-store",
//       title: "Low-Latency Fraud Scoring & Drift Monitor",
//       category: "MLOps & Data",
//       year: "2024",
//       accent: "indigo",
//       summary:
//         "Event-driven anomaly and fraud inference pipeline consuming Kafka transaction streams with Redis online feature lookup under 25ms SLA.",
//       metrics: [
//         { value: "21ms", label: "End-to-End p99" },
//         { value: "3.4K", label: "Events / Sec" },
//       ],
//       tags: ["Kafka", "Redis", "FastAPI", "Docker", "Grafana"],
//       problem:
//         "Batch overnight fraud rules caught compromised cards hours too late, while heavy ML endpoints timed out during peak checkout traffic.",
//       architecture:
//         "Engineered stateful velocity aggregates over Kafka streams synced into a Redis online feature store, paired with an ONNX-compiled ensemble classifier and live Prometheus/Grafana feature-drift dashboards.",
//       results:
//         "Sustained 3,400 events/sec at 21ms p99 latency with zero dropped transactions during simulated peak load tests.",
//       githubUrl: "https://github.com/your-username/realtime-fraud-mlops",
//       demoUrl: "",
//     },
//     {
//       id: "multivariate-demand-forecast",
//       title: "Hierarchical Retail Demand Forecaster",
//       category: "Predictive ML",
//       year: "2024",
//       accent: "emerald",
//       summary:
//         "Probabilistic multi-horizon SKU forecasting system combining Temporal Fusion Transformers and LightGBM with quantile prediction intervals.",
//       metrics: [
//         { value: "-22%", label: "WMAPE vs Baseline" },
//         { value: "15K+", label: "SKUs Forecasted" },
//       ],
//       tags: ["PyTorch Forecasting", "LightGBM", "Polars", "DuckDB"],
//       problem:
//         "Static moving-average forecasts triggered stockouts during seasonal spikes and over-stocking on long-tail SKUs.",
//       architecture:
//         "Processed 4 years of POS, holiday, and promotion calendars using Polars & DuckDB, trained quantile LightGBM + TFT ensembles, and reconciled forecasts across store-category hierarchies.",
//       results:
//         "Reduced WMAPE by 22% over existing seasonal baselines across 15,000+ SKUs and delivered P10/P50/P90 safety-stock bands.",
//       githubUrl: "https://github.com/your-username/demand-forecasting-tft",
//       demoUrl: "",
//     },
//   ],

//   // Work Experience Timeline
//   experience: [
//     {
//       role: "AI / Machine Learning Engineer",
//       organization: "NovaMind Labs (Sample Company)",
//       location: "Bengaluru, India",
//       period: "2024 — Present",
//       highlights: [
//         "Architected hybrid RAG & agentic workflow services serving 45K+ daily enterprise queries at <180ms retrieval latency.",
//         "Fine-tuned open-weight LLMs (Llama-3 & Mistral) via QLoRA and deployed quantized models on vLLM, cutting token costs by 42%.",
//         "Built automated LLM evaluation pipelines (RAGAS + golden test sets) integrated into GitHub Actions CI/CD.",
//       ],
//     },
//     {
//       role: "Data Scientist",
//       organization: "FinPulse Analytics (Sample Company)",
//       location: "Pune / Hybrid",
//       period: "2022 — 2024",
//       highlights: [
//         "Developed XGBoost and neural propensity models for churn prediction and credit risk scoring across 1.2M+ active users.",
//         "Migrated legacy pandas ETL jobs to PySpark and DuckDB, reducing daily feature generation runtime from 3.5 hrs to 22 mins.",
//         "Created live model drift and calibration monitors in MLflow and Grafana to trigger automated retraining alerts.",
//       ],
//     },
//     {
//       role: "Machine Learning Intern",
//       organization: "VisionGrid AI (Sample Company)",
//       location: "Remote",
//       period: "2022 (6 Months)",
//       highlights: [
//         "Trained object detection models (YOLOv5/v8) for warehouse package damage detection, improving recall by 11%.",
//         "Automated dataset labeling QA and built FastAPI inference wrappers containerized with Docker.",
//       ],
//     },
//   ],

//   // Education & Certifications
//   education: [
//     {
//       badge: "DEGREE",
//       title: "B.Tech in Computer Science & Engineering (AI & Data Science)",
//       organization: "National Institute of Technology (Sample University)",
//       period: "2018 — 2022 • CGPA: 8.9 / 10",
//     },
//     {
//       badge: "CERTIFICATION",
//       title: "AWS Certified Machine Learning — Specialty",
//       organization: "Amazon Web Services",
//       period: "Valid 2024 — 2027",
//     },
//     {
//       badge: "SPECIALIZATION",
//       title: "Deep Learning & Generative AI with LLMs",
//       organization: "DeepLearning.AI",
//       period: "Completed 2024",
//     },
//     {
//       badge: "ACHIEVEMENT",
//       title: "Kaggle Competitions Expert (Top 4% Finish)",
//       organization: "Kaggle • Tabular & NLP Tracks",
//       period: "2023 — 2025",
//     },
//   ],

//   // Social & Profile Links (Edit URLs with your real profiles)
//   socials: [
//     { label: "GitHub", url: "https://github.com/your-username", handle: "@your-username" },
//     { label: "LinkedIn", url: "https://linkedin.com/in/your-username", handle: "/in/your-username" },
//     { label: "Hugging Face", url: "https://huggingface.co/your-username", handle: "hf.co/your-username" },
//     { label: "Kaggle", url: "https://kaggle.com/your-username", handle: "kaggle/your-username" },
//   ],
// };

/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION FILE (Single Source of Truth)
 * ============================================================================
 * Both index.html and resume.html automatically read from this file.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Vaibhav Adityanath Jha (JAVA)",
    initials: "JAVA",
    headline: "AI, ML & Python Developer",
    statusText: "Open to AI, Data Science & Python Internships",
    location: "Ahmedabad, Gujarat, India • Remote Friendly",
    email: "vaibhavadityanathjha@gmail.com", // [Update] Apna asli email yahan dalein

    // Optional: Apni photo assets/ mein rakhkar path dein (e.g., "assets/profile.jpg")
    avatarImage: "assets\profile pic.png",

    // Optional: Apna PDF resume assets/ mein rakhkar path dein (e.g., "assets/Vaibhav_Jha_CV.pdf")
    customResumePdf: "",

    // Animated typing roles in the hero section
    typedRoles: [
      "AI & Machine Learning Projects",
      "Python & Data Science Dashboards",
      "Computer Vision Applications",
      "Flask & Streamlit Web Apps",
    ],

    tagline:
      "I am an engineering student building hands-on AI, machine learning, computer vision, and data science applications—turning ideas into working Python prototypes and interactive web dashboards.",

    // Console card metadata (top-right card in Hero)
    consoleTitle: "profile://vaibhav-jha-ai",
    currentFocus: "Computer Vision, Applied ML & GenAI Apps",
    experienceLevel: "B.E. Student • Project Builder",
    availability: "Open for Internships",
    domains: [
      "Applied Machine Learning",
      "Computer Vision",
      "Data Science & EDA",
      "Python Web Apps",
    ],
  },

  // 4 Key metrics shown below the Hero section
  stats: [
    { value: "6+", label: "Hands-On Projects Built" },
    { value: "Python", label: "Primary Development Stack" },
    { value: "GTU", label: "Engineering Curriculum" },
    { value: "Open", label: "Internships" },
  ],

  // About section paragraphs & highlight cards
  about: {
    paragraphs: [
      "I am Vaibhav Jha, an engineering student under Gujarat Technological University (GTU) focused on Artificial Intelligence, Machine Learning, Computer Vision, and Data Science.",
      "I learn best by building end-to-end projects—from cleaning raw CSV datasets and training predictive models to deploying interactive Streamlit and Flask dashboards integrated with the Google Gemini API.",
      "Alongside academics",
    ],
    highlights: [
      { label: "PRIMARY STACK", value: "Python • Flask • Streamlit" },
      { label: "DATA & ML", value: "pandas • scikit-learn • OpenCV" },
      { label: "WEB & DB", value: "HTML/CSS/JS • MySQL" },
      { label: "OPEN TO", value: "Internships" },
    ],
    pillars: [
      {
        num: "01",
        title: "Hands-On Implementation",
        desc: "Every concept from ML, AI, and Computer Vision is translated into a working, testable prototype on localhost.",
      },
      {
        num: "02",
        title: "Pragmatic Debugging",
        desc: "Methodical troubleshooting of dependencies, runtime errors, and data pipelines to keep projects clean and reliable.",
      },
      {
        num: "03",
        title: "Open-Source & Free-Tier First",
        desc: "Building practical solutions with open-source Python libraries and free-tier APIs like Google Gemini.",
      },
    ],
  },

  // Skills Matrix (4 Bento Cards)
  skills: [
    {
      title: "Data Science & Machine Learning",
      description: "Data cleaning, exploratory analysis, visualization, and predictive modeling.",
      icon: "brain",
      items: [
        { name: "pandas & NumPy", tier: "Core" },
        { name: "scikit-learn", tier: "Core" },
        { name: "Matplotlib & Seaborn", tier: "Core" },
        { name: "OpenCV", tier: "Core" },
        { name: "EDA & Data Cleaning" },
        { name: "openpyxl (Excel Automation)" },
        { name: "Power BI (Learning)" },
      ],
    },
    {
      title: "AI, Computer Vision & APIs",
      description: "Generative AI integration, multimodal monitoring, and automation.",
      icon: "sparkles",
      items: [
        { name: "Google Gemini API", tier: "Core" },
        { name: "Computer Vision", tier: "Core" },
        { name: "Python API Integrations", tier: "Core" },
        { name: "Recommendation Systems" },
      ],
    },
    {
      title: "Web Development & Databases",
      description: "Interactive dashboards, backend apps, and relational databases.",
      icon: "layers",
      items: [
        { name: "Flask", tier: "Core" },
        { name: "Streamlit", tier: "Core" },
        { name: "HTML5 & CSS3", tier: "Core" },
        { name: "JavaScript" },
        { name: "MySQL" },
        { name: "SQLite" },
      ],
    },
    {
      title: "Tools, Workflow & Content",
      description: "Local development, version control, and technical project showcases.",
      icon: "terminal",
      items: [
        { name: "Python", tier: "Core" },
        { name: "VS Code", tier: "Core" },
        { name: "Git & GitHub" },
      ],
    },
  ],

  // Featured AI, Data Science & Web Projects
  projects: [
    {
      id: "neurotrack-ai",
      title: "NeuroTrack AI — Neurological Symptom Monitor",
      category: "Computer Vision",
      year: "2026",
      accent: "cyan",
      summary:
        "Interactive Python and Streamlit dashboard for multimodal neurological symptom monitoring across facial movements, hand movements, and voice characteristics.",
      metrics: [
        { value: "3 Modes", label: "Face • Hand • Voice" },
        { value: "Streamlit", label: "Interactive Dashboard" },
      ],
      tags: ["Python", "Streamlit", "Computer Vision", "OpenCV"],
      problem:
        "Monitoring subtle neurological cues requires observing multiple signals together rather than relying on a single static check.",
      architecture:
        "Built a modular dashboard.py application in Python and Streamlit that combines facial movement analysis, hand movement tracking, and voice characteristic inputs in one interface.",
      results:
        "Delivered a working local prototype for multimodal symptom monitoring with ongoing refinements and debugging.",
      githubUrl: "https://github.com/your-username", // [Update] Project repo link
      demoUrl: "",
    },
    {
      id: "ai-project-guide",
      title: "AI Project Guide & Recommendation System",
      category: "GenAI & LLMs",
      year: "2026",
      accent: "indigo",
      summary:
        "Project-Based Learning (PBL) web app that guides students and recommends tailored technical projects using the Google Gemini API.",
      metrics: [
        { value: "Gemini 2.0", label: "Flash API Powered" },
        { value: "Flask + DB", label: "SQLite Backend" },
      ],
      tags: ["Python", "Flask", "SQLite", "Gemini API", "HTML/CSS/JS"],
      problem:
        "Students often struggle to pick suitable academic projects aligned with their skills, tools, and time constraints.",
      architecture:
        "Built a full-stack Flask web application backed by SQLite (projects.db), integrated with Google Gemini API (gemini-2.0-flash) and a clean HTML/CSS/JS frontend, accompanied by a PBL presentation deck.",
      results:
        "Successfully completed as a PBL deliverable providing dynamic project ideas and structured guidance on localhost.",
      githubUrl: "https://github.com/your-username", // [Update] Project repo link
      demoUrl: "",
    },
    {
      id: "ai-dataset-analyzer",
      title: "AI Dataset Analyzer Web App",
      category: "Predictive ML",
      year: "2026",
      accent: "emerald",
      summary:
        "Python web application for uploading, exploring, visualizing, and analyzing CSV and Excel datasets automatically.",
      metrics: [
        { value: "CSV / XLSX", label: "Multi-Format Support" },
        { value: "Auto EDA", label: "Charts & Insights" },
      ],
      tags: ["Python", "pandas", "Matplotlib", "Seaborn", "scikit-learn", "openpyxl"],
      problem:
        "Manually writing repetitive boilerplate scripts for every new spreadsheet slows down initial exploratory data analysis.",
      architecture:
        "Developed app.py integrating pandas, NumPy, openpyxl, Matplotlib, Seaborn, and scikit-learn to parse tabular files, compute summaries, and generate visual plots.",
      results:
        "Streamlined CSV and Excel dataset inspection into a single reusable local analysis workflow.",
      githubUrl: "https://github.com/your-username", // [Update] Project repo link
      demoUrl: "",
    },
    {
      id: "netflix-eda-cleaning",
      title: "Netflix Titles Data Cleaning & Visualization",
      category: "Data Science",
      year: "2026",
      accent: "cyan",
      summary:
        "End-to-end data cleaning and exploratory visual analysis on the Netflix titles dataset to uncover content and trend patterns.",
      metrics: [
        { value: "EDA", label: "Visual Insights" },
        { value: "Clean CSV", label: "Exported Pipeline" },
      ],
      tags: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn"],
      problem:
        "Raw media catalog datasets contain missing values, inconsistent formatting, and unstandardized categories that distort analysis.",
      architecture:
        "Built a repeatable Python cleaning pipeline on netflix_titles.csv using pandas and NumPy, exported cleaned_netflix_data.csv, and plotted distributions with Matplotlib and Seaborn.",
      results:
        "Produced a clean, analysis-ready dataset and clear visual charts highlighting content trends.",
      githubUrl: "https://github.com/your-username", // [Update] Project repo link
      demoUrl: "",
    },
    {
      id: "personal-portfolio-web",
      title: "Interactive Personal Portfolio Website",
      category: "Web Development",
      year: "2026",
      accent: "indigo",
      summary:
        "Responsive personal portfolio built with HTML, CSS, and JavaScript, featured in a walkthrough video on Code Sprint Java.",
      metrics: [
        { value: "Vanilla JS", label: "Fast & Lightweight" },
        { value: "YouTube", label: "Video Walkthrough" },
      ],
      tags: ["HTML5", "CSS3", "JavaScript"],
      problem:
        "Needed a clean, customizable online showcase for projects, skills, and resume tailored for internship applications.",
      architecture:
        "Designed a responsive static site driven by a single configuration file (data.js) so projects and profile details stay easy to update.",
      results:
        "Completed and showcased as a full project demo video on the Code Sprint Java YouTube channel.",
      githubUrl: "https://github.com/your-username", // [Update] Project repo link
      demoUrl: "",
    },
    {
      id: "garden-management-concept",
      title: "Garden Management Website Concept",
      category: "Web Development",
      year: "2026",
      accent: "emerald",
      summary:
        "Design Engineering (DE) web concept featuring login authentication flows and structured plant care descriptions.",
      metrics: [
        { value: "DE Canvas", label: "Mind Mapping" },
        { value: "Auth UI", label: "Login Flow Design" },
      ],
      tags: ["UI/UX", "Web Design", "Design Engineering"],
      problem:
        "New plant owners often lack a simple, centralized space to track plant care instructions and maintenance basics.",
      architecture:
        "Mapped user journeys, login authentication requirements, and plant care content sections for the Design Engineering mind mapping canvas.",
      results:
        "Delivered a structured concept blueprint ready for frontend and backend implementation.",
      githubUrl: "",
      demoUrl: "",
    },
  ],

  // Experience & Independent Work Timeline
  experience: [

    {
      role: "Academic Project Builder",
      organization: "Gujarat Technological University (GTU) Coursework",
      location: "Ahmedabad, Gujarat",
      period: "2026",
      highlights: [
        "Built end-to-end prototypes across AI, Computer Vision, Data Science, and Web Development (NeuroTrack AI, AI Project Guide, AI Dataset Analyzer).",
        "Created structured PBL presentations, Design Engineering mind maps, and Python EDA pipelines.",
      ],
    },
  ],

  // Education & Core Coursework
  education: [
    {
      badge: "DEGREE",
      title: "Bachelor of Engineering (GTU Curriculum)",
      organization: "Shree Swaminarayan Institute Of Technology (SSIT)",
      period: "Ongoing • Ahmedabad, Gujarat",
    },
    {
      badge: "AI & DATA",
      title: "Python",
      organization: "Disha Computer Institute",
      period: "3 month",
    },
    {
      badge: "AI & DATA",
      title: "AI/ML",
      organization: "Nirmaan Organization",
      period: "Ongoing • Ahmedabad, Gujarat",
    },
    {
      badge: "SECURITY & SE",
      title: "Cryptography & Network Security (3161606) • Agile & UI/UX (3171610) • SPM (3171609)",
      organization: "Core GTU Engineering Subjects",
      period: "Coursework",
    },
  ],

  // Social & Profile Links (Apne asli URLs yahan update karein)
  socials: [
    { label: "GitHub", url: "https://github.com/your-username", handle: "@your-username" },
    { label: "LinkedIn", url: "https://linkedin.com/in/your-username", handle: "/in/your-username" },
  ],
};