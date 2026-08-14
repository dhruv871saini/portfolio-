export const person = {
  name: "Dhruv Saini",
  initials: "DS",
  role: "Full Stack Engineer",
  tagline: "OTT · AI Pipelines · Scalable Systems",
  currentCompany: "Mogi I/O",
  currentTitle: "SDE I",
  location: "India",
  email: "dhruvsaini871@gmail.com",
  phone: "+91 7011643240",
  linkedin: "https://linkedin.com/in/dhruv-saini-a88482241/",
  github: "https://github.com/dhruv871saini",
  heroLine1: "I build systems that",
  heroLine2: "don't break under pressure.",
  heroDesc:
    "Full Stack Engineer crafting high-performance OTT platforms, AI-powered tools, and backend infrastructure that handles real scale — from 60 FPS mobile feeds to sub-300ms API responses.",
};

export const stats = [
  { value: 85, suffix: "%", label: "API latency reduced" },
  { value: 60, suffix: "fps", label: "Mobile feed performance" },
  { value: 8, suffix: "+", label: "Production projects" },
  { value: 1, suffix: "yr+", label: "Production experience" },
];

export const skills = [
  {
    category: "Frontend",
    icon:  "🎨",
    items: ["React.js", "React Native", "Next.js", "TypeScript", "Angular", "Redux", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: "⚙️",
    items: ["Node.js", "Express.js", "REST APIs", "Microservices", "Event-driven Architecture", "RabbitMQ"],
  },
  {
    category: "AI & LLM",
    icon: "🤖",
    items: ["Gemini API", "Groq (LLaMA)", "Ollama", "RAG pipelines", "ChromaDB", "LLM fallback chains"],
  },
  {
    category: "Databases",
    icon: "🗄️",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "DynamoDB", "ChromaDB"],
  },
  {
    category: "Cloud & DevOps",
    icon: "☁️",
    items: ["AWS SQS", "AWS S3", "AWS EC2", "Docker", "Kubernetes", "CI/CD", "Jenkins", "GCP"],
  },
  {
    category: "Media & Streaming",
    icon:  "🎬",
    items: ["HLS", "FFmpeg", "Video Transcoding", "OTT Architecture", "Puppeteer", "OneSignal"],
  },
];

export const experience = [
  {
    company: "Mogi I/O",
    url: "https://mogi.io",
    role: "Software Development Engineer I",
    period: "Apr 2025 – Present",
    current: true,
    summary: "Building scalable OTT infrastructure, high-performance React Native feeds, and async backend systems for a media streaming platform.",
    highlights: [
      {
        title: "Microservice Refactor",
        desc: "Refactored a 3-service chain into a Redis-coordinated design — eliminated cascading failures, cut p95 latency 85% (2000ms → 300ms), payload size ↓50%.",
        metric: "↓85% latency",
      },
      {
        title: "Async Write Pipelines",
        desc: "Rebuilt Continue Watching & Watch Later with write-behind pattern across AWS SQS, MongoDB, Redis — achieving sub-200ms perceived write latency in the UI.",
        metric: "<200ms writes",
      },
      {
        title: "KLIP — Short-form Video Feed",
        desc: "React Native feed with gesture navigation and tight render discipline, holding ~60 FPS (17ms/frame). Social actions (likes/comments) under 100ms feedback.",
        metric: "60fps native",
      },
      {
        title: "OTP Passwordless Auth",
        desc: "End-to-end passwordless login across RN client, verification APIs, and session handoff — with defensive expiry, rate-limit, and predictable UX status mapping.",
        metric: "3-layer auth",
      },
      {
        title: "Push Notifications",
        desc: "Integrated OneSignal on React Native — permission prompts, foreground display, deep link routing, and actionable payloads (coupon copy-to-clipboard).",
        metric: "OneSignal",
      },
      {
        title: "Shoppable Reels Funnel",
        desc: "Built 3-step in-player commerce funnel (discovery → product → checkout) with caching-aware reads minimizing blocking calls on the watch surface.",
        metric: "3-step funnel",
      },
      {
        title: "Dual Analytics Pipelines",
        desc: "Designed two independent pipelines for revenue and storage/cost signals — supporting near-real-time troubleshooting views and daily batch rollups.",
        metric: "2 pipelines",
      },
      {
        title: "GCP Cost Automation",
        desc: "Automated GCP hygiene using schedules and retention policies across 3 resource families — reclaiming orphaned capacity and reducing recurring cloud waste.",
        metric: "3 families",
      },
    ],
  },
];

export const projects = [
  {
    id: "repomind",
    num: "01",
    name: "RepoMind",
    year: "2026",
    tagline: "RAG backend that answers questions about any GitHub repo",
    desc: "Ingests a GitHub repository, parses code into function-level chunks across Python/TS/JS/Go/Java, embeds them with Ollama into ChromaDB, and builds an import graph in PostgreSQL. Ask pipeline retrieves by vector similarity, expands related files via the import graph, then grounds an Ollama chat answer in the retrieved code — with auditable Query/QueryChunk records of what grounded each response.",
    stack: [
      "FastAPI",
      "Python",
      "PostgreSQL",
      "ChromaDB",
      "Ollama",
      "RAG",
      "GitPython",
      "SQLAlchemy",
    ],
    github: "https://github.com/dhruv871saini/RepoMind",
    live: null,
    accent: "#ff6b35",
    featured: true,
    badges: ["AI/LLM", "RAG", "Backend"],
  },

  {
    id: "resumate",
    num: "02",
    name: "ResuMate",
    year: "2025",
    tagline: "AI-powered resume optimization platform",
    desc: "A full-stack AI platform that analyzes resumes against job descriptions, rewrites them to be ATS-optimized, and generates polished PDFs. Built a multi-stage AI pipeline with Gemini → Groq (LLaMA) → Ollama fallback chain for resilience. Features checkpoint-based PostgreSQL saves, Cloudinary file storage, four Puppeteer HTML-to-PDF templates, and resume parsing for PDF/DOCX files.",
    stack: [
      "Next.js 15",
      "Node.js",
      "PostgreSQL",
      "Gemini API",
      "Groq",
      "Ollama",
      "Puppeteer",
      "Cloudinary",
      "TypeScript",
    ],
    github: "https://github.com/dhruv871saini/resumate",
    live: "https://resumate-pink.vercel.app/",
    accent: "#00d2ff",
    featured: true,
    badges: ["AI/LLM", "Full Stack", "Live"],
  },

  {
    id: "transformer",
    num: "03",
    name: "Transformer",
    year: "2026",
    tagline: "Media transcoding engine with HLS output",
    desc: "Upload-to-playback transcoding pipeline with 4-rung adaptive bitrate (1080p / 720p / 480p / 360p), HLS packaging, poster and thumbnail generation, storage-backed manifests, async worker orchestration, RabbitMQ fan-out, exponential backoff, and dead-letter queue handling.",
    stack: [
      "Node.js",
      "RabbitMQ",
      "FFmpeg",
      "HLS",
      "AWS S3",
      "Worker Pools",
      "TypeScript",
    ],
    github: "https://github.com/dhruv871saini/transformer-transcoding_engine-",
    live: null,
    accent: "#39ff8a",
    featured: true,
    badges: ["Media", "Async", "HLS"],
  },

  {
    id: "stacktask",
    num: "04",
    name: "StackTask",
    year: "2025",
    tagline: "Modern productivity & task management platform",
    desc: "A modern full-stack task management application focused on productivity, realtime updates, and clean workflow organization. Features secure JWT authentication, CRUD task management, priority levels, due dates, progress tracking, optimistic UI updates, and a fully responsive dashboard.",
    stack: [
      "React.js",
      "Node.js",
      "MongoDB",
      "Express.js",
      "JWT",
      "Redux",
    ],
    github: "https://github.com/dhruv871saini/NewPortfolio",
    live: "https://todo-list-onl4.onrender.com",
    accent: "#22c55e",
    featured: false,
    badges: ["Full Stack", "Productivity", "Realtime"],
  },

  {
    id: "deployflow",
    num: "05",
    name: "DeployFlow",
    year: "2025",
    tagline: "Distributed cron & event scheduler",
    desc: "A backend scheduling system for delayed jobs, recurring tasks, and distributed event execution. Includes retry queues, failure recovery, execution monitoring, modular worker services, Redis-backed scheduling, and scalable background processing.",
    stack: [
      "Node.js",
      "Cron",
      "MongoDB",
      "Express.js",
      "Redis",
    ],
    github: "https://github.com/dhruv871saini/deploy-event-schedular",
    live: "https://deploy-event-schedular.onrender.com",
    accent: "#f59e0b",
    featured: false,
    badges: ["Backend", "Distributed", "Scheduler"],
  },

  {
    id: "chatterbox",
    num: "06",
    name: "Chatter Box",
    year: "2025",
    tagline: "Real-time chat application with WebSockets",
    desc: "A production-grade one-to-one messaging application featuring real-time communication with Socket.IO, typing indicators, read receipts, online presence, JWT authentication, protected routes, and a responsive WhatsApp-inspired interface powered by an event-driven backend.",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "JWT",
    ],
    github: "https://github.com/dhruv871saini/chatterbox",
    live: "https://chatterbox-1-oum0.onrender.com",
    accent: "#8b5cf6",
    featured: false,
    badges: ["Realtime", "WebSocket", "Full Stack"],
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Applications",
    school: "Indira Gandhi National Open University",
    short: "IGNOU",
    period: "Jul 2022 – Jul 2025",
    focus: "Computer Science, Data Structures, Web Development",
  },
];
