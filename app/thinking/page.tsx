import { Footer } from "@/components/Footer";
import { ThinkingContent } from "@/components/ThinkingContent";

export const metadata = {
  title: "Thinking — Rohan Parmar",
  description: "Engineering notes on zero-downtime ERP and carrier integrations, HIPAA-aligned PHI encryption, and idempotent payment systems.",
};

export default function ThinkingPage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <ThinkingContent />
      <Footer />
    </main>
  );
}
