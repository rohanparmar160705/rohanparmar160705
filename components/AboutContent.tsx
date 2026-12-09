"use client";

import profile from "@/data/profile.json";
import { posts } from "@/data/posts";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const experience = profile.experience;

const convictions = [
  {
    label: "Reliability under partial failure.",
    body: "External ERPs, carrier APIs, and payment gateways will time out or retry out of order. Idempotency keys, atomic CAS guards, singleton token locks, and durable BullMQ queues keep production predictable when dependencies wobble.",
  },
  {
    label: "Security and compliance by construction.",
    body: "HIPAA and GDPR guarantees cannot be bolted on after launch. Field-level AES-256-GCM encryption, AWS KMS DEK boundaries, hash-chained audit trails, and legal-hold checks belong inside the core domain model.",
  },
  {
    label: "End-to-end ownership across time zones.",
    body: "From translating ambiguous client requirements in the US, Norway, or MENA into data models, to shipping resilient APIs and debugging live production edge cases — owning the full lifecycle makes systems coherent.",
  },
];

export function AboutContent() {
  return (
    <div className="w-full px-6 md:px-12">
      <div className="max-w-5xl mx-auto">

        {/* Opening */}
        <section style={{ paddingTop: "clamp(40px, 6vw, 80px)", paddingBottom: "32px" }}>
          <div className="grid grid-cols-1 md:grid-cols-[340px_1fr] gap-6 md:gap-12 items-start">
            {/* Photo — Portrait sized to match 1280x1226 natural ratio without shoulder clipping */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7, ease: EASE }}
              className="rounded-lg overflow-hidden relative [aspect-ratio:1/1] md:[aspect-ratio:10/11] w-full md:self-start"
              style={{ border: "1px solid var(--border)" }}
            >
              <Image
                src="/images/headshot.jpg?v=2"
                alt={profile.name}
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                style={{ objectFit: "cover", objectPosition: "center top" }}
                quality={95}
                priority
              />
            </motion.div>

            {/* Text */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "20px",
                }}
              >
                About
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-serif-display)",
                  fontSize: "clamp(26px, 3vw, 40px)",
                  fontWeight: 400,
                  lineHeight: 1.2,
                  color: "var(--text)",
                  margin: "0 0 24px",
                  letterSpacing: "-0.01em",
                }}
              >
                Shipping resilient backend systems to production across borders.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "15px",
                  lineHeight: 1.75,
                  color: "var(--text-muted)",
                  margin: "0 0 20px",
                }}
              >
                I&apos;m {profile.name}, a {profile.title} at {profile.employer} based in Indore, India, working remotely with engineering and product teams across the US, Europe, and MENA.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "15px",
                  lineHeight: 1.75,
                  color: "var(--text-muted)",
                  margin: "0 0 20px",
                }}
              >
                As Founding Engineer (SDE-1) at BuildBit, I built the Wellma AI telehealth assistant (Anthropic Claude + JEV Decision Layer with fail-closed Consent gates, CrisisDetector regex fail-safe, BM25 RAG, 9 tools, 18 test suites) and the entire Wellcome Care HIPAA-compliant telehealth backend (498 commits, 46 models, 50 services — AES-256-GCM PHI encryption, Agora RTC/RTM video + STT, WebAuthn MFA, Stripe Connect payouts). I also shipped Visma ERP + PostNord EDI integrations on Frakt360, cut PostgreSQL storage by 99.6% and LLM costs by ~60% on Nutri, and engineered atomic payout systems on Niam Bladi.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "15px",
                  lineHeight: 1.75,
                  color: "var(--text-muted)",
                  margin: "0 0 20px",
                }}
              >
                Previously, as a Software Engineer Intern at RIDE EVEE (Aarsaar Technologies), I architected Kafka + Redis GPS streaming pipelines cutting DB write-load by 90%+ across 100+ concurrent rides with idempotent Razorpay billing, after building Node.js/React and AWS EC2/Docker/Jenkins CI/CD systems as a Full Stack Developer Intern at WebElevate Technologies.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "15px",
                  lineHeight: 1.75,
                  color: "var(--text-muted)",
                  margin: "0 0 28px",
                }}
              >
                I completed my Bachelor of Computer Applications (CGPA 8.5) at Mandsaur University in 2026 and enjoy building high-throughput distributed backends, Go services, and clean developer tooling.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.06em",
                  color: "var(--text-muted)",
                }}
              >
                {profile.experience.map((item) => item.company).join(" · ")}
              </motion.p>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section style={{ paddingTop: "40px", paddingBottom: "32px" }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "12px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              marginBottom: "24px",
            }}
          >
            Experience
          </motion.p>

          <div>
            {experience.map((item, i) => (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.07, duration: 0.5, ease: EASE }}
                style={{ display: "grid", gridTemplateColumns: "28px 1fr", gap: "16px" }}
              >
                {/* Spine */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ height: "18px", flexShrink: 0 }} />
                  <div
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      border: "1px solid var(--border)",
                      backgroundColor: "var(--bg)",
                      flexShrink: 0,
                      position: "relative",
                      zIndex: 1,
                    }}
                  />
                  {i < experience.length - 1 && (
                    <div
                      style={{
                        flex: 1,
                        width: "1px",
                        backgroundColor: "var(--border)",
                        marginBottom: "-18px",
                      }}
                    />
                  )}
                </div>

                {/* Content */}
                <div style={{ paddingTop: "18px", paddingBottom: "36px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "10px",
                      flexWrap: "wrap",
                      marginBottom: "4px",
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: "15px", fontWeight: 500, color: "var(--text)" }}>
                      {item.company}
                    </span>
                    <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.05em", color: "var(--text-muted)" }}>
                      {item.role}
                    </span>
                  </div>
                  <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.04em", color: "var(--text-muted)", margin: "0 0 10px" }}>
                    {item.period} · {item.location}
                  </p>
                  <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: "14px", lineHeight: 1.65, color: "var(--text-muted)", margin: 0 }}>
                    {item.note}
                  </p>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.4 }}
              style={{ paddingLeft: "44px", display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}
            >
              <Link
                href="/resume"
                className="link-hover"
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.05em",
                  textDecoration: "none",
                  borderBottom: "1px solid var(--border)",
                  paddingBottom: "1px",
                  lineHeight: 1,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                Full resume & XYZ metrics
                <ArrowRight size={12} strokeWidth={1.5} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Convictions + Engineering Notes */}
        <section style={{ paddingTop: "40px", paddingBottom: "56px" }}>
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-12 md:gap-16 items-start">

            {/* Convictions */}
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "24px",
                }}
              >
                Engineering Principles
              </motion.p>

              <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
                {convictions.map((c, i) => (
                  <motion.div
                    key={c.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.08, duration: 0.5, ease: EASE }}
                  >
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: "15px", fontWeight: 500, color: "var(--text)", margin: "0 0 8px" }}>
                      {c.label}
                    </p>
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: "14px", lineHeight: 1.7, color: "var(--text-muted)", margin: 0 }}>
                      {c.body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Engineering Notes */}
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "24px",
                }}
              >
                Notes
              </motion.p>

              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                {posts.map((post, i) => (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.08, duration: 0.5, ease: EASE }}
                  >
                    <Link
                      href={`/thinking/${post.slug}`}
                      className="group"
                      style={{ textDecoration: "none", display: "block" }}
                    >
                      <p className="opacity-90 group-hover:opacity-100 transition-opacity duration-150" style={{
                        fontFamily: "var(--font-dm-sans)",
                        fontSize: "14px",
                        fontWeight: 500,
                        lineHeight: 1.45,
                        color: "var(--text)",
                        margin: "0 0 5px",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "5px",
                      }}>
                        <span>{post.title}</span>
                        <ArrowRight size={12} strokeWidth={1.5} style={{ color: "var(--text-muted)", flexShrink: 0, marginTop: "4px" }} />
                      </p>
                      <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", letterSpacing: "0.05em", color: "var(--text-muted)", margin: 0 }}>
                        {post.date} · {post.readTime} min read
                      </p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
