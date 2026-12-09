"use client";

import type { LucideIcon } from "lucide-react";
import {
  BellRing,
  Bot,
  Code2,
  CreditCard,
  FileSpreadsheet,
  KeyRound,
  Link2,
  Navigation,
  Server,
  ShieldCheck,
  Sparkles,
  Truck,
  Video,
  Wallet,
} from "lucide-react";
import type { Project } from "@/data/work-projects";

interface VisualSpec {
  icon: LucideIcon;
  tag: string;
}

const SLUG_VISUALS: Record<string, VisualSpec> = {
  "wellma-ai-assistant": { icon: Bot, tag: "JEV · CLAUDE" },
  "hipaa-telehealth-video": { icon: Video, tag: "AGORA · STT" },
  "phi-encryption-mfa-gdpr": { icon: ShieldCheck, tag: "AES-256 · KMS" },
  "telehealth-onboarding-fcm": { icon: BellRing, tag: "13+12 · FCM" },
  "stripe-connect-overtime-billing": { icon: CreditCard, tag: "STRIPE CONNECT" },
  "visma-erp-peppol-invoicing": { icon: FileSpreadsheet, tag: "VISMA · BULLMQ" },
  "postnord-edi-rates-shopify": { icon: Truck, tag: "POSTNORD · ZPL" },
  "nutri-media-ai-coach": { icon: Sparkles, tag: "WEBP · VISION" },
  "niam-bladi-payments-payouts": { icon: Wallet, tag: "CAS · CRONS" },
  "multi-platform-rbac-ai-saas": { icon: KeyRound, tag: "RBAC · RS256" },
  "aarsaar-kafka-gps-razorpay": { icon: Navigation, tag: "KAFKA · WS" },
  "webelevate-cloud-cicd-suite": { icon: Server, tag: "EC2 · DOCKER" },
  "code-collab": { icon: Code2, tag: "YJS · CRDT" },
  "go-url-shortener": { icon: Link2, tag: "GO · REDIS" },
};

const DEFAULT_VISUAL: VisualSpec = { icon: Server, tag: "SYSTEM" };

export function ProjectThumbnail({
  project,
  size = "sm",
}: {
  project: Project;
  size?: "sm" | "md";
}) {
  if (project.thumbnailImage) {
    return (
      <img
        src={project.thumbnailImage}
        alt={project.title}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    );
  }

  const { icon: Icon, tag } = SLUG_VISUALS[project.slug] ?? DEFAULT_VISUAL;
  const isCompact = size === "sm";

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isCompact ? "8px" : "12px",
        backgroundImage:
          "radial-gradient(rgba(17, 19, 24, 0.14) 1px, transparent 1px)",
        backgroundSize: isCompact ? "14px 14px" : "18px 18px",
      }}
    >
      <div
        style={{
          width: isCompact ? "44px" : "56px",
          height: isCompact ? "44px" : "56px",
          borderRadius: isCompact ? "12px" : "14px",
          backgroundColor: "rgba(255, 255, 255, 0.68)",
          border: "1px solid rgba(17, 19, 24, 0.12)",
          boxShadow: "0 4px 14px rgba(17, 19, 24, 0.08)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#111318",
        }}
      >
        <Icon size={isCompact ? 22 : 28} strokeWidth={1.5} aria-hidden />
      </div>

      <span
        style={{
          fontFamily: "var(--font-dm-mono)",
          fontSize: isCompact ? "9px" : "10px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "rgba(17, 19, 24, 0.78)",
          backgroundColor: "rgba(255, 255, 255, 0.52)",
          border: "1px solid rgba(17, 19, 24, 0.1)",
          borderRadius: "4px",
          padding: isCompact ? "2px 6px" : "3px 8px",
          lineHeight: 1.3,
        }}
      >
        {tag}
      </span>
    </div>
  );
}
