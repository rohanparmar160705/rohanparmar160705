export type InlineBlock =
  | { type: "text"; content: string }
  | { type: "heading"; content: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; content: string; attribution?: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export type Block =
  | { type: "text"; content: string }
  | { type: "heading"; content: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "video"; youtubeId: string; caption?: string }
  | { type: "video-aside"; youtubeId: string; children: InlineBlock[] }
  | { type: "image-grid"; images: { src: string; alt: string }[]; columns?: 2 | 3 }
  | { type: "slideshow"; images: { src: string; alt: string }[] }
  | { type: "image-aside"; image: { src: string; alt: string; caption?: string }; children: InlineBlock[] }
  | { type: "image-aside-stack"; images: { src: string; alt: string; caption?: string }[]; children: InlineBlock[] }
  | { type: "comparison"; before: { label: string; steps: Array<{ text: string; warning?: boolean }>; note: string }; after: { label: string; steps: Array<{ text: string }>; note: string } }
  | { type: "ia-comparison"; before: { label: string; items: Array<{ text: string; depth: number }>; notes: string[] }; after: { label: string; items: Array<{ text: string; depth: number }>; notes: string[] } }
  | { type: "metrics"; items: { value: string; label: string; trend?: "up" | "down" }[] }
  | { type: "quote"; content: string; attribution?: string }
  | { type: "quote-list"; items: Array<{ text: string; attribution?: string }> }
  | { type: "two-col"; left: InlineBlock[]; right: InlineBlock[] }
  | { type: "list"; items: string[] }
  | { type: "link"; label: string; href: string };

export interface Section {
  label: string;
  blocks: Block[];
}

export interface CaseStudy {
  slug: string;
  company: string;
  category: string;
  title: string;
  description: string;
  role: string;
  period: string;
  heroImage?: string;
  sections: Section[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "wellma-ai-assistant",
    company: "BuildBit · Wellma AI",
    category: "Agentic AI, JEV Decision Layer & Safety",
    title: "Wellma — JEV-Gated Agentic Telehealth AI Assistant",
    description:
      "Built the TypeScript + Anthropic Claude (claude-sonnet-4-6) AI backend governed by the JEV (jev-latest) Decision Layer, fail-closed Consent gates (0.7), BM25 RAG over US state licensing rules, and 9 mobile-scoped tools.",
    role: "Founding Engineer (Backend Owner)",
    period: "2026",
    sections: [],
  },
  {
    slug: "nutri-media-ai-coach",
    company: "BuildBit · Nutri",
    category: "Media Architecture & AI",
    title: "99.6% DB Storage Reduction & Multimodal AI Coach",
    description:
      "Cut PostgreSQL storage by 99.6%, media payloads by ~90%, and LLM API costs by ~60% via WebP + Vercel Blob migration and bounded OpenAI Vision streaming.",
    role: "Founding Engineer (SDE-1)",
    period: "2026",
    sections: [],
  },
  {
    slug: "hipaa-telehealth-video",
    company: "BuildBit · Wellcome Care",
    category: "Real-Time Video & AI",
    title: "HIPAA Telehealth Video & AI Transcription",
    description:
      "Delivered zero-cross-session-leak live consultations and automated transcripts across 100% of telehealth sessions via Agora RTC/RTM and an encrypted STT-to-S3 pipeline.",
    role: "Backend Engineer (Primary Owner)",
    period: "2026",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Delivered zero-cross-session-leak live telehealth video and automated session transcripts across 100% of clinical consultations by integrating the Agora RTC/RTM SDK with Firebase-gated role tokens, 6 deterministic UIDs per session, 30-second heartbeat lifecycle tracking, and an Agora Real-Time STT → VTT → AES-256 S3 → MongoDB transcript merge pipeline.",
          },
          {
            type: "metrics",
            items: [
              { value: "6", label: "Deterministic UIDs / session", trend: "up" },
              { value: "30s", label: "Heartbeat interval (2m stale)", trend: "up" },
              { value: "AES-256", label: "Encrypted S3 VTT storage", trend: "up" },
              { value: "498", label: "Backend commits shipped", trend: "up" },
            ],
          },
        ],
      },
      {
        label: "Architecture & Session Safety",
        blocks: [
          {
            type: "list",
            items: [
              "Built REST token issuance delivering role-scoped Agora RTC/RTM tokens (patient vs. therapist) gated by Firebase Auth and verified session membership.",
              "Enforced session-scoped channel isolation and deterministic UID mapping to block early joins and prevent cross-session token or channel reuse.",
              "Implemented automated session lifecycle state transitions with 30s heartbeats, 2-minute stale participant thresholds, auto-start, auto-expiry, and abandonment detection.",
              "Engineered the real-time AI transcription pipeline: Agora Real-Time STT → VTT files → AES-256 encrypted AWS S3 → per-segment MongoDB persistence → merged chat + transcript download dashboard.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "phi-encryption-mfa-gdpr",
    company: "BuildBit · Wellcome Care",
    category: "Security & Compliance",
    title: "Field-Level PHI Encryption, MFA & GDPR Self-Delete",
    description:
      "Built HIPAA/GDPR-aligned data protection from the ground up with AES-256-GCM field encryption, AWS KMS DEK management, hash-chained audit logs, WebAuthn MFA, and 30-day self-delete.",
    role: "Backend Engineer (Primary Owner)",
    period: "2026",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Achieved HIPAA- and GDPR-aligned protection across 100% of sensitive patient and clinician records by implementing AES-256-GCM field-level encryption backed by AWS KMS + Secrets Manager canonical DEK storage, hash-chained immutable audit trails, mandatory WebAuthn passkey + phone-OTP MFA, and an automated 30-day self-delete workflow with legal hold verification.",
          },
          {
            type: "metrics",
            items: [
              { value: "AES-256-GCM", label: "Field-level PHI encryption", trend: "up" },
              { value: "30 days", label: "GDPR erasure SLA", trend: "down" },
              { value: "46", label: "Mongoose models governed", trend: "up" },
              { value: "50", label: "Backend services built", trend: "up" },
            ],
          },
        ],
      },
      {
        label: "Security Controls Shipped",
        blocks: [
          {
            type: "list",
            items: [
              "Encrypted patient DOB, mental health notes, therapist SSN, and support ticket contents at the application layer using a unified AWS Secrets Manager DEK + AWS KMS key hierarchy.",
              "Constructed hash-chained immutable audit logs covering consent grants, live chat messages, RBAC role edits, and support ticket mutations.",
              "Enforced mandatory patient MFA combining device WebAuthn passkeys (with hardened origin validation), atomic single-use tokens, and verified phone OTP.",
              "Architected patient and therapist self-delete flows that check legal holds (unpaid invoices, active integrations), anonymize personal fields while retaining legally required billing records, purge Firebase users + S3 documents + FCM tokens, and confirm completion within the 30-day GDPR deadline.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "telehealth-onboarding-fcm",
    company: "BuildBit · Wellcome Care",
    category: "Clinical Onboarding & Queues",
    title: "Multi-State Licensing, Onboarding & 10k+ Push Pipeline",
    description:
      "Automated 13-step patient and 12-step therapist onboarding, US multi-state license renewal workflows, Socket.IO + Redis real-time chat, and BullMQ FCM push delivery.",
    role: "Backend Engineer (Primary Owner)",
    period: "2026",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Automated US multi-state clinical compliance and scaled async delivery to 10,000+ push notifications by building 13-step patient and 12-step therapist onboarding (NPPES, OIG exclusion, state license checks, 4-way consent), a BullMQ distributed license-expiry worker, Socket.IO + Redis adapter chat, and Firebase Cloud Messaging multicast workers (concurrency=10, 500 tokens/call, 34 templates).",
          },
          {
            type: "metrics",
            items: [
              { value: "10,000+", label: "Async FCM notifications", trend: "up" },
              { value: "34", label: "Notification templates", trend: "up" },
              { value: "13 + 12", label: "Onboarding workflow steps", trend: "up" },
              { value: "500/call", label: "FCM multicast batch size", trend: "up" },
            ],
          },
        ],
      },
      {
        label: "Key Engineering Details",
        blocks: [
          {
            type: "list",
            items: [
              "Built multi-state therapist license renewal, document versioning, admin review queues, and clinical booking gates preventing sessions in inactive or unverified states.",
              "Migrated license-expiry notifications to a BullMQ distributed scheduler with Redis-persisted admin digests and day-0 threshold validation.",
              "Implemented non-blocking FCM delivery via sendEachForMulticast (BullMQ concurrency=10, 3 exponential-backoff retries from 2s base) with automatic pruning of invalid tokens.",
              "Resolved a production WebSocket reconnect race condition in Socket.IO + Redis adapter chat that previously caused duplicate message delivery.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "stripe-connect-overtime-billing",
    company: "BuildBit · Wellcome Care",
    category: "Fintech & Billing",
    title: "Stripe Connect Payouts & Overtime Billing",
    description:
      "End-to-end therapist payouts via Stripe Connect Express paired with automated overtime charge cascades, multi-card retry, and subscription past-due settlement.",
    role: "Backend Engineer (Primary Owner)",
    period: "2026",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Eliminated manual therapist payout reconciliation and overtime billing leakage on Wellcome Care by integrating Stripe Connect Express onboarding and payouts, automated session overtime charge cascades, multi-card fallback retry, and past-due balance settlement inside subscription auto-renewal webhooks.",
          },
          {
            type: "metrics",
            items: [
              { value: "Connect", label: "Stripe Express payouts", trend: "up" },
              { value: "Multi-card", label: "Automated retry cascade", trend: "up" },
              { value: "5", label: "Admin metric timeframes", trend: "up" },
            ],
          },
        ],
      },
      {
        label: "Billing & Revenue Workflows",
        blocks: [
          {
            type: "list",
            items: [
              "Removed legacy mock billing logic and modernized AWS SDK v3 integrations with strict request/webhook validation.",
              "Implemented therapist subscription plan gates, payout pagination for bulk runs, and bank account management APIs.",
              "Tied unpaid session overtime dues directly into the Stripe subscription billing cycle (checkout, auto-renew, and webhooks) so past-due balances settle automatically upon payment success.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "visma-erp-peppol-invoicing",
    company: "BuildBit · Frakt360",
    category: "ERP, Invoicing & Async Infra",
    title: "VismaNet ERP Consolidation, Invoicing & Async Platform",
    description:
      "Consolidated Maventa & Tripletex onto VismaNet across 4 production repos (676 commits, ~253 PRs) with lifecycle webhooks, overdue shipment blocking, ActiveCompanyResolver, BullMQ FCM broadcasts, and Redis-first Socket.IO chat.",
    role: "Backend & Full-Stack Engineer",
    period: "2026",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Eliminated fragmented multi-provider Norwegian billing debt and multi-company data leaks across 4 Frakt360 repositories (676 commits, ~253 PRs) by consolidating Maventa and Tripletex (removing 1,797+ legacy lines) onto VismaNet batch invoicing, enforcing automatic past-due shipment blocks via SENT → UNPAID → OVERDUE webhooks, resolving active-company switch race conditions with ActiveCompanyResolver, and offloading broadcasts and support chat onto BullMQ and Redis-first Socket.IO.",
          },
          {
            type: "metrics",
            items: [
              { value: "676 / 4", label: "Commits across 4 repos", trend: "up" },
              { value: "1,797+", label: "Legacy ERP lines removed", trend: "down" },
              { value: "VismaNet", label: "Unified billing & PDFs", trend: "up" },
              { value: "BullMQ + FCM", label: "Async broadcasts & chat", trend: "up" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "postnord-edi-rates-shopify",
    company: "BuildBit · Frakt360",
    category: "Carrier APIs & E-Commerce",
    title: "PostNord 9-Method Carrier Engine, Tariff Tests & Shopify App",
    description:
      "Integrated all 9 PostNord shipping methods behind a Redis token-bucket rate limiter, verified Excel-aligned pricing with 11 Jest suites, and hardened Shopify checkout, dual-HMAC webhooks, and ZPL-to-PDF label relays.",
    role: "Backend & Shopify App Engineer",
    period: "2026",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Eliminated PostNord API rate-limit bursts, tariff calculation drift, and cross-shop Shopify fulfillment collisions on Frakt360 by integrating all 9 PostNord shipping methods behind a 9-file Redis token-bucket rate limiter, verifying an Excel-aligned dynamic pricing engine with 11 Jest test suites, and hardening frakt360-shopify-app (191 commits, ~100 PRs) with dual-HMAC webhook verification, shopDomain-scoped deduplication, 3-retry (800ms) order sync, and a rate-limited ZPL-to-PDF label relay.",
          },
          {
            type: "metrics",
            items: [
              { value: "9 Methods", label: "PostNord B2B/B2C & Pallet", trend: "up" },
              { value: "11 Suites", label: "Jest Excel-tariff verified", trend: "up" },
              { value: "Token Bucket", label: "Redis PostNord limiter", trend: "up" },
              { value: "Dual HMAC", label: "Cross-shop & ZPL secured", trend: "up" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "niam-bladi-payments-payouts",
    company: "BuildBit · Niam Bladi",
    category: "Payments, Crons & Delivery",
    title: "NAPS 3D Secure, Atomic Payouts, 4 Crons & Yumlo Delivery",
    description:
      "Hardened Moroccan NAPS 3DS card payments with RSA card tokenization and auto cart-restore, eliminated double payouts via CAS guards, automated 4 GMT+1 crons to zero manual ops, and shipped Yumlo delivery + RTL Arabic/French PDFKit invoices.",
    role: "Backend Engineer",
    period: "2026",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Eliminated vendor double-payout race conditions, failed-checkout cart loss, and inventory overselling on Niam Bladi (~370 commits, 55 PRs, 15 MongoDB collections) while cutting manual operational interventions to 0 over 6 weeks and resolving a ~30% revenue undercount, by engineering atomic compare-and-swap (CAS) payout guards with unique indexes, NAPS MXPlus V1 3D Secure card payments with RSA/PKCS#8 tokenization and auto cart-restore, 4 production GMT+1 cron schedulers, Yumlo rider dispatch with Arabic FCM notifications, and RTL Arabic + French PDFKit monthly invoices.",
          },
          {
            type: "metrics",
            items: [
              { value: "370 / 55", label: "Commits & PRs (15 collections)", trend: "up" },
              { value: "4 Crons", label: "0 manual ops (6 weeks)", trend: "down" },
              { value: "~30%", label: "Revenue undercount fixed", trend: "up" },
              { value: "CAS + Index", label: "Zero double-payout races", trend: "up" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "multi-platform-rbac-ai-saas",
    company: "BuildBit · Client Platforms",
    category: "Multi-Tenant SaaS & AI",
    title: "Multi-Tenant RBAC, Chrome Extension SaaS & AI Quotas",
    description:
      "Dynamic RBAC across 3 platforms, RS256 Chrome extension auth + multi-tier Stripe billing for SEV/Bid-or-Skip, and AI quota gates + N+1 performance fixes on Nutri.",
    role: "Full-Stack / Backend Engineer",
    period: "2026",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Hardened multi-tenant access control and AI cost boundaries across client platforms by shipping an 11-module dynamic RBAC matrix with audit logging (Wellcome Care), x-company-id multi-tenancy (Frakt360), RS256 Chrome extension auth with multi-tier Stripe plan switching (SEV / Bid-or-Skip), and daily AI/scan quota gates plus N+1 query fixes (Nutri).",
          },
        ],
      },
      {
        label: "Cross-Platform Deliverables",
        blocks: [
          {
            type: "list",
            items: [
              "SEV & Bid-or-Skip: Migrated the Chrome extension from client-side keys to server-side AI APIs secured via RS256 service tokens, 1-click Google OAuth chromiumapp linking, multi-tier Stripe subscription switching, and webhook reconciliation.",
              "Nutri: Built AI + manual support ticket panels, enforced per-plan daily AI & scan quota gates, hardened admin coaching/KB access controls, and eliminated N+1 member badge queries.",
              "FusionFly / RockyLabs / BuildBit Referral: Implemented multi-origin Next.js ISR revalidation, milestone referral payout tracking, and strict Firebase Admin auth middleware.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "aarsaar-kafka-gps-razorpay",
    company: "Aarsaar Technologies",
    category: "Event-Driven Streaming",
    title: "Kafka GPS Streaming & Idempotent Razorpay Billing",
    description:
      "Reduced DB write-load by 90% with sub-100ms WebSocket ride tracking via Kafka + Redis and eliminated duplicate Razorpay transactions with idempotency keys and DB locking.",
    role: "SDE Intern",
    period: "Dec 2025 – Mar 2026",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Reduced database write-load by 90% while sustaining sub-100ms live map updates across 100+ concurrent production rides by architecting an event-driven Kafka + Redis buffering pipeline with WebSockets and MongoDB Bulk Writes, and eliminated duplicate Razorpay payment transactions by adding idempotency keys, database-level locking, rate limiting, and a Pan-India corporate tariff + RBAC engine.",
          },
          {
            type: "metrics",
            items: [
              { value: "90%", label: "DB write-load reduction", trend: "down" },
              { value: "<100ms", label: "Live WebSocket map latency", trend: "down" },
              { value: "100+", label: "Concurrent production rides", trend: "up" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "code-collab",
    company: "Personal Project",
    category: "Collaborative Systems",
    title: "Code Collab — Real-Time Collaborative Coding Platform",
    description:
      "Conflict-free collaborative editor with Yjs CRDTs, Monaco Editor, Socket.IO, and an isolated Dockerized code-execution engine across Python, Java, C++, and Node.js.",
    role: "Creator & Full-Stack Engineer",
    period: "2025",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Achieved sub-100ms multi-cursor sync and conflict-free collaborative code editing across Python, Java, C++, and Node.js runtimes by combining Yjs CRDTs, Monaco Editor, and Socket.IO with an isolated Dockerized execution engine, Redis caching, Prisma/PostgreSQL persistence, and 100% containerized Jenkins CI/CD.",
          },
          {
            type: "metrics",
            items: [
              { value: "<100ms", label: "Multi-cursor CRDT sync", trend: "down" },
              { value: "4", label: "Sandboxed languages", trend: "up" },
              { value: "100%", label: "Containerized Jenkins CI/CD", trend: "up" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "go-url-shortener",
    company: "Personal Project",
    category: "Go Backend",
    title: "Go URL Shortener — High-Performance REST API",
    description:
      "Containerized Go (Gin) REST API featuring GORM/PostgreSQL persistence, Redis caching for fast redirects, and JWT-authenticated link management.",
    role: "Creator & Backend Engineer",
    period: "2025",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Delivered low-latency redirect lookups and authenticated link lifecycle management by building a containerized Go (Gin) REST API backed by GORM/PostgreSQL persistence, Redis read-through caching, and JWT authorization.",
          },
        ],
      },
    ],
  },
  {
    slug: "webelevate-cloud-cicd-suite",
    company: "WebElevate Technologies",
    category: "Cloud & CI/CD",
    title: "Containerized EC2 Deployments & WebSocket Admin Suite",
    description:
      "Built modular Express REST & WebSocket APIs with JWT/OTP/RBAC auth, React admin dashboards, Dockerized AWS EC2 + Nginx deployments, and Jenkins webhook CI/CD with Discord alerts.",
    role: "Full Stack Developer Intern",
    period: "Jun 2025 – Nov 2025",
    sections: [
      {
        label: "Impact (Google XYZ)",
        blocks: [
          {
            type: "text",
            content:
              "Standardized environment parity and accelerated release visibility across full-stack deployments, by containerizing Node.js/Express.js and React applications with Docker on AWS EC2 behind Nginx reverse proxies and automating Jenkins webhook CI/CD with real-time Discord build notifications.",
          },
          {
            type: "list",
            items: [
              "Developed modular RESTful APIs in Node.js & Express.js with input validation and maintainable service layers.",
              "Built WebSocket-driven real-time features and secured endpoints using JWT, email OTP verification, and RBAC.",
              "Built React admin dashboards with optimized state management and performance-focused rendering.",
            ],
          },
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
