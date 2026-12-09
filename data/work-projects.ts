export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  company?: string;
  category: string;
  disciplines: string[];
  title: string;
  description: string;
  slug: string;
  thumbnail: string;
  thumbnailImage?: string;
  year: string;
  metrics?: ProjectMetric[];
}

export interface CompanyGroup {
  company: string;
  context: string;
  projects: Project[];
}

export const groups: CompanyGroup[] = [
  {
    company: "BuildBit · Wellma AI",
    context: "JEV-gated agentic Claude AI assistant for HIPAA telehealth (78 src files, 18 test suites, 63 commits)",
    projects: [
      {
        category: "Agentic AI & JEV Safety Layer",
        disciplines: ["AI & Agents", "Security & Auth", "Integrations"],
        title: "Wellma — JEV-Gated Agentic Telehealth AI Assistant",
        description:
          "Built the TypeScript + Anthropic Claude (claude-sonnet-4-6) backend governed by the JEV (jev-latest) Decision Layer (CrisisDetector + regex fail-safe, Intent/Completeness gates, fail-closed ConsentGate at 0.7 threshold), post-LLM OutputFilter, BM25 RAG over US state licensing docs, and 9 mobile-scoped tools.",
        slug: "wellma-ai-assistant",
        thumbnail: "linear-gradient(140deg, #e0ebf5 0%, #92b6d8 100%)",
        year: "2026",
        metrics: [
          { value: "JEV + Claude", label: "jev-latest & Sonnet 4.6" },
          { value: "9 Tools", label: "Mobile-scoped w/ token fwd" },
          { value: "0.7 Gate", label: "Fail-closed Consent" },
          { value: "18 Suites", label: "Unit & jailbreak tests" },
        ],
      },
    ],
  },
  {
    company: "BuildBit · Wellcome Care",
    context: "Full US HIPAA-compliant telehealth backend (498 commits, 222 src files, 46 models, 50 services)",
    projects: [
      {
        category: "Real-Time Video & AI",
        disciplines: ["Real-Time", "Security & Auth"],
        title: "Wellcome Care — HIPAA Telehealth Video & AI Transcription",
        description:
          "Architected the entire telehealth backend (498 commits, 46 Mongoose models, 50 services) and delivered zero-cross-session-leak video consultations + live STT-to-S3 transcripts via Agora RTC/RTM, 6 deterministic UIDs, and 30s heartbeats.",
        slug: "hipaa-telehealth-video",
        thumbnail: "linear-gradient(140deg, #e2efe8 0%, #9ec4b2 100%)",
        year: "2026",
        metrics: [
          { value: "498", label: "Backend commits owned" },
          { value: "46 / 50", label: "Models & services" },
          { value: "6", label: "Deterministic UIDs/session" },
          { value: "30s", label: "Heartbeat (2m stale)" },
        ],
      },
      {
        category: "Security & Compliance",
        disciplines: ["Security & Auth", "Distributed Systems"],
        title: "Field-Level PHI Encryption, MFA & GDPR Self-Delete",
        description:
          "Secured PHI across patient DOB, mental health notes, and therapist SSN using AES-256-GCM + AWS KMS DEK, hash-chained immutable audit trails, mandatory WebAuthn passkey + phone-OTP MFA, and 30-day GDPR self-delete.",
        slug: "phi-encryption-mfa-gdpr",
        thumbnail: "linear-gradient(140deg, #e4e8f0 0%, #9fb0cc 100%)",
        year: "2026",
        metrics: [
          { value: "AES-256-GCM", label: "PHI field encryption" },
          { value: "30 days", label: "GDPR erasure SLA" },
          { value: "WebAuthn", label: "Passkey + OTP MFA" },
        ],
      },
      {
        category: "Clinical Onboarding, Queues & Stripe",
        disciplines: ["Distributed Systems", "Integrations", "Real-Time"],
        title: "13+12 Onboarding, 10k+ FCM Push & Stripe Connect Billing",
        description:
          "Built 13-step patient + 12-step therapist onboarding (NPPES, OIG, 4-way consent), BullMQ license-expiry workers, 10,000+ FCM multicast push notifications (34 templates), Socket.IO + Redis chat, and Stripe Connect Express payouts.",
        slug: "telehealth-onboarding-fcm",
        thumbnail: "linear-gradient(140deg, #daeaf4 0%, #8fb8d6 100%)",
        year: "2026",
        metrics: [
          { value: "10,000+", label: "Async FCM pushes" },
          { value: "13 + 12", label: "Onboarding steps" },
          { value: "500/call", label: "Multicast batching" },
          { value: "34", label: "Notification templates" },
        ],
      },
      {
        category: "Fintech & Billing",
        disciplines: ["Integrations", "Distributed Systems"],
        title: "Stripe Connect Payouts, Overtime Cascade & Dunning",
        description:
          "Automated therapist Connect Express payouts, session overtime charge cascades, multi-card retry, and past-due balance settlement inside Stripe subscription auto-renewal webhooks.",
        slug: "stripe-connect-overtime-billing",
        thumbnail: "linear-gradient(140deg, #e8e2f4 0%, #b2a6d8 100%)",
        year: "2026",
        metrics: [
          { value: "Connect", label: "Express payouts" },
          { value: "Multi-card", label: "Dunning retry flow" },
          { value: "5", label: "Admin metric windows" },
        ],
      },
    ],
  },
  {
    company: "BuildBit · Frakt360",
    context: "Nordic logistics across 4 repos: 676 commits, ~253 PRs (Node.js, Shopify Remix/Prisma, 2× Next.js)",
    projects: [
      {
        category: "ERP, Invoicing & Async Infra",
        disciplines: ["Integrations", "Distributed Systems", "Real-Time"],
        title: "VismaNet ERP Consolidation, Invoicing & Async Platform",
        description:
          "Consolidated Maventa & Tripletex (removing 1,797+ legacy lines) onto VismaNet batch invoicing with lifecycle webhooks (SENT → UNPAID → OVERDUE), past-due shipment blocking, custom PDFs, ActiveCompanyResolver, BullMQ FCM broadcasts, and Redis-first Socket.IO support chat.",
        slug: "visma-erp-peppol-invoicing",
        thumbnail: "linear-gradient(140deg, #f0e8df 0%, #ccb296 100%)",
        year: "2026",
        metrics: [
          { value: "1,797+", label: "Legacy ERP lines removed" },
          { value: "VismaNet", label: "Maventa/Tripletex unified" },
          { value: "BullMQ + FCM", label: "Async broadcasts & chat" },
          { value: "Overdue Block", label: "Halts unpaid shipping" },
        ],
      },
      {
        category: "Carrier APIs & E-Commerce",
        disciplines: ["Integrations", "Full Stack", "Security & Auth"],
        title: "PostNord 9-Method Carrier Engine, Tariff Tests & Shopify App",
        description:
          "Built PostNord EDI across all 9 services protected by a 9-file Redis token-bucket rate limiter, an Excel-aligned pricing engine verified by 11 Jest suites, dual-HMAC Shopify webhooks with shopDomain dedup, 3-retry order sync, and a rate-limited ZPL-to-PDF relay.",
        slug: "postnord-edi-rates-shopify",
        thumbnail: "linear-gradient(140deg, #f4e8da 0%, #d8ba92 100%)",
        year: "2026",
        metrics: [
          { value: "9 Methods", label: "PostNord B2B/B2C & Pallet" },
          { value: "11 Suites", label: "Jest Excel-tariff verified" },
          { value: "Token Bucket", label: "Redis PostNord limiter" },
          { value: "Dual HMAC", label: "Cross-shop & ZPL secured" },
        ],
      },
    ],
  },
  {
    company: "BuildBit · Nutri",
    context: "AI nutrition platform, WebP media architecture & cost-optimized OpenAI Vision coach",
    projects: [
      {
        category: "Media Architecture & AI",
        disciplines: ["AI & Agents", "Distributed Systems", "Full Stack"],
        title: "99.6% DB Storage Reduction & Multimodal AI Coach",
        description:
          "Cut PostgreSQL storage by 99.6% and upload payloads by ~90% via browser WebP + Vercel Blob migration across 7 features, and cut OpenAI Vision LLM costs by ~60% with bounded context, max_tokens caps, and non-medical guardrails.",
        slug: "nutri-media-ai-coach",
        thumbnail: "linear-gradient(140deg, #e0f0e6 0%, #98c9ac 100%)",
        year: "2026",
        metrics: [
          { value: "99.6%", label: "Postgres storage cut" },
          { value: "~90%", label: "Media payload reduction" },
          { value: "~60%", label: "LLM API cost savings" },
          { value: "7", label: "Features migrated zero-downtime" },
        ],
      },
    ],
  },
  {
    company: "BuildBit · Niam Bladi & Client Platforms",
    context: "MENA food-saving marketplace (~370 commits, 55 PRs, 15 collections) & Chrome extension SaaS",
    projects: [
      {
        category: "Payments, Crons & Delivery",
        disciplines: ["Integrations", "Security & Auth", "Distributed Systems"],
        title: "NAPS 3D Secure, Atomic Payouts, 4 Crons & Yumlo Delivery",
        description:
          "Eliminated double-payout races via atomic CAS guards + unique indexes, cut manual ops to zero across 4 GMT+1 crons, fixed a ~30% revenue undercount, and shipped NAPS 3DS RSA card tokens with auto cart-restore, Yumlo delivery, RTL Arabic/French PDFs, and ReDoS/OTP hardening.",
        slug: "niam-bladi-payments-payouts",
        thumbnail: "linear-gradient(140deg, #ddf0ec 0%, #98c8be 100%)",
        year: "2026",
        metrics: [
          { value: "CAS + Index", label: "Zero double-payout races" },
          { value: "4 Crons", label: "0 manual ops (6 weeks)" },
          { value: "~30%", label: "Revenue undercount fixed" },
          { value: "RTL + FR", label: "Arabic/French PDF & Yumlo" },
        ],
      },
      {
        category: "Multi-Tenant SaaS & AI",
        disciplines: ["Security & Auth", "Full Stack"],
        title: "Multi-Tenant RBAC, Chrome Extension SaaS & Support Chat",
        description:
          "Shipped an 11-module RBAC matrix, x-company-id multi-tenancy, RS256 Chrome extension auth with Stripe tier switching (SEV / Bid-or-Skip), and Socket.IO + Redis pub/sub reconnect deduplication across 2 platforms.",
        slug: "multi-platform-rbac-ai-saas",
        thumbnail: "linear-gradient(140deg, #dde4f0 0%, #9db0d4 100%)",
        year: "2026",
        metrics: [
          { value: "11-mod", label: "Dynamic RBAC matrix" },
          { value: "RS256", label: "Extension service auth" },
          { value: "2", label: "Platforms chat deduped" },
        ],
      },
    ],
  },
  {
    company: "RIDE EVEE (Aarsaar Technologies)",
    context: "Real-time mobility & corporate booking backend",
    projects: [
      {
        category: "Event-Driven Streaming",
        disciplines: ["Real-Time", "Integrations"],
        title: "Kafka GPS Streaming & Idempotent Razorpay Billing",
        description:
          "Cut DB write-load by 90%+ with sub-100ms WebSocket ride tracking across 100+ concurrent rides via Kafka + Redis + MongoDB bulk writes, and eliminated duplicate Razorpay transactions with idempotency keys and DB locking.",
        slug: "aarsaar-kafka-gps-razorpay",
        thumbnail: "linear-gradient(140deg, #ede4da 0%, #c4ad92 100%)",
        year: "2026",
        metrics: [
          { value: "90%+", label: "DB write-load reduced" },
          { value: "<100ms", label: "WebSocket map latency" },
          { value: "100+", label: "Concurrent rides" },
        ],
      },
    ],
  },
  {
    company: "WebElevate Technologies",
    context: "Full-stack Node.js, React & AWS EC2/Docker infrastructure",
    projects: [
      {
        category: "Cloud & CI/CD",
        disciplines: ["Full Stack", "Distributed Systems"],
        title: "Containerized EC2 Deployments & WebSocket Admin Suite",
        description:
          "Built modular Express REST & WebSocket APIs with JWT/OTP/RBAC auth, React admin dashboards, Dockerized AWS EC2 + Nginx deployments, and Jenkins webhook CI/CD with Discord alerts.",
        slug: "webelevate-cloud-cicd-suite",
        thumbnail: "linear-gradient(140deg, #ebe6f2 0%, #b5aad0 100%)",
        year: "2025",
        metrics: [
          { value: "EC2", label: "Docker + Nginx proxy" },
          { value: "Jenkins", label: "Webhook CI/CD + Discord" },
        ],
      },
    ],
  },
  {
    company: "Personal Projects",
    context: "Distributed systems & backend engineering",
    projects: [
      {
        category: "Collaborative Systems",
        disciplines: ["Real-Time", "Full Stack"],
        title: "Code Collab — Real-Time Collaborative Coding Platform",
        description:
          "Sub-100ms multi-cursor editing with Yjs CRDTs, JWT WebSockets with per-room mutexes, Docker-sandboxed compilers across 4 languages, and 100% containerized Jenkins CI/CD.",
        slug: "code-collab",
        thumbnail: "linear-gradient(140deg, #dce2f2 0%, #9ab0de 100%)",
        year: "2025",
        metrics: [
          { value: "<100ms", label: "Multi-cursor CRDT sync" },
          { value: "4", label: "Sandboxed languages" },
          { value: "100%", label: "Jenkins containerized CI" },
        ],
      },
      {
        category: "Go Backend",
        disciplines: ["Distributed Systems"],
        title: "Go URL Shortener — High-Performance REST API",
        description:
          "Containerized Go (Gin) REST API featuring GORM/PostgreSQL persistence, Redis caching for fast redirects, and JWT-secured link creation.",
        slug: "go-url-shortener",
        thumbnail: "linear-gradient(140deg, #e0ece8 0%, #9cc0b4 100%)",
        year: "2025",
        metrics: [
          { value: "Go + Gin", label: "GORM & Redis cache" },
          { value: "JWT", label: "Secured link API" },
        ],
      },
    ],
  },
];

export const allProjects = groups.flatMap((g) =>
  g.projects.map((p) => ({ ...p, company: g.company }))
);
