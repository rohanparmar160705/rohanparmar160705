import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function NowSection() {
  return (
    <section className="w-full px-6 md:px-12 pb-24">
      <div className="max-w-5xl mx-auto" style={{ borderTop: "1px solid var(--border)", paddingTop: "40px" }}>
        <h2
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: "12px",
            fontWeight: 400,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            margin: "0 0 16px",
          }}
        >
          Now
        </h2>

        <p
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "15px",
            lineHeight: 1.7,
            color: "var(--text-muted)",
            margin: "0 0 20px",
          }}
        >
          Right now, I&apos;m shipping production backend infrastructure at BuildBit across US HIPAA-compliant telehealth, Nordic ERP and carrier integrations, and AI-enabled SaaS platforms — while seeking fully remote SDE-1 opportunities with US and EU engineering teams.
        </p>

        <div>
          <Link
            href="/thinking"
            className="link-hover"
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "12px",
              letterSpacing: "0.06em",
              textDecoration: "none",
              borderBottom: "1px solid var(--border)",
              paddingBottom: "1px",
              lineHeight: 1,
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            Engineering notes
            <ArrowRight size={12} strokeWidth={1.5} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
