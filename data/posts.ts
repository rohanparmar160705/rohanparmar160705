export type PostBlock =
  | { type: "text"; content: string }
  | { type: "heading"; content: string; level?: 2 | 3 }
  | { type: "quote"; content: string; attribution?: string }
  | { type: "list"; items: string[] }
  | { type: "code"; content: string; language?: string }
  | { type: "footnote"; content: string; label?: string }
  | { type: "divider" }
  | {
      type: "interactive";
      component: "navmark-demo" | "taxonomy-diagram" | "theme-demo" | "closure-comparison";
    };

export interface Post {
  slug: string;
  title: string;
  subtitle?: string;
  date: string;
  readTime: number;
  tags: string[];
  excerpt: string;
  thumbnail?: string;
  blocks: PostBlock[];
}

export const posts: Post[] = [
  {
    slug: "zero-downtime-erp-and-carrier-integrations",
    title: "Zero-downtime ERP and carrier integrations in production",
    subtitle: "Singleton OAuth refresh, BullMQ step pipelines, and fallback pricing for Nordic logistics",
    date: "November 2026",
    readTime: 5,
    tags: ["Integrations", "BullMQ", "Distributed Systems"],
    excerpt:
      "How we structured Visma eAccounting and PostNord integrations on Frakt360 so token refreshes never stampede, invoice batches survive transient failures, and shipping checkout never blocks on carrier downtime.",
    blocks: [
      {
        type: "text",
        content:
          "External ERP and carrier APIs fail in predictable ways: OAuth tokens expire mid-batch, rate limits kick in under load, and upstream endpoints time out right when a merchant wants to print a shipping label. Treating those failures as edge cases guarantees support tickets.",
      },
      {
        type: "heading",
        content: "Preventing token refresh stampedes",
        level: 2,
      },
      {
        type: "text",
        content:
          "When 3 concurrent BullMQ workers process a batch of 100+ invoices against Visma eAccounting, naive expiry checks cause multiple workers to refresh the OAuth 2.0 token simultaneously. Instead, we added a 5-minute expiry buffer behind a singleton in-flight refresh lock so only one refresh executes while concurrent callers await the same promise.",
      },
      {
        type: "heading",
        content: "Decomposing invoicing into a 4-step BullMQ pipeline",
        level: 2,
      },
      {
        type: "text",
        content:
          "Generating Norwegian Peppol BIS Billing 3.0 invoices involves four distinct failure boundaries: creating the draft in Visma, fetching the persisted entity, releasing it, and dispatching via sendToAutoInvoice. Modeling these as discrete pipeline steps with 5 retries per step (5s to 60s exponential backoff) and up to 5 cycle retries keeps partial progress durable without duplicating invoices.",
      },
      {
        type: "quote",
        content:
          "Every external webhook and queue step needs an idempotency boundary — otherwise retries turn transient network blips into duplicate invoices or double fulfillments.",
      },
      {
        type: "heading",
        content: "Graceful degradation in dynamic carrier rates",
        level: 2,
      },
      {
        type: "text",
        content:
          "On PostNord REST API v3, checkout quotes merge live delivery options with an Excel-backed tariff across 100+ shipping methods, customer discounts, energy/toll multipliers, and 25% VAT. When the carrier API stalls, the rate engine falls back to static weight-tier pricing so merchants can still complete shipments without stalling checkout.",
      },
    ],
  },
  {
    slug: "idempotency-encryption-and-audit-trails",
    title: "Idempotency, PHI encryption, and audit trails in multi-region backends",
    subtitle: "Engineering patterns from Wellcome Care (US HIPAA telehealth) and Niam Bladi (MENA payouts)",
    date: "October 2026",
    readTime: 6,
    tags: ["Security", "HIPAA", "Payments"],
    excerpt:
      "Lessons from building HIPAA-aligned field-level encryption, WebAuthn MFA, and atomic compare-and-swap payout guards across production platforms.",
    blocks: [
      {
        type: "text",
        content:
          "Whether protecting patient mental health notes under HIPAA or settling vendor payouts in a marketplace, correctness cannot rely on happy-path client behavior. The database and cryptographic boundaries have to enforce invariants even under retries, reconnects, and concurrent requests.",
      },
      {
        type: "heading",
        content: "Field-level PHI encryption with AWS KMS + Secrets Manager",
        level: 2,
      },
      {
        type: "text",
        content:
          "In Wellcome Care, sensitive attributes — patient DOB, clinical notes, therapist SSN, and support payloads — are encrypted at the application layer with AES-256-GCM using a canonical Data Encryption Key (DEK) managed via AWS KMS and Secrets Manager. Combined with hash-chained immutable audit logs and 30-day GDPR self-delete workflows that verify legal holds before anonymization, compliance becomes a structural property rather than a manual checklist.",
      },
      {
        type: "heading",
        content: "Atomic compare-and-swap guards for payouts",
        level: 2,
      },
      {
        type: "text",
        content:
          "On Niam Bladi, concurrent admin actions or webhook retries could otherwise race on vendor payout settlement. Pairing unique database payout indexes with atomic compare-and-swap (CAS) status transitions ensures a payout transitions to settled exactly once, while failed card callbacks automatically restore customer carts instead of stranding orders.",
      },
      {
        type: "footnote",
        content:
          "Built across production Node.js, MongoDB, PostgreSQL, Redis, and BullMQ services deployed for US, Nordic, and MENA clients at BuildBit.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
