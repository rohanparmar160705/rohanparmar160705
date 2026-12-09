import { Footer } from "@/components/Footer";
import { ResumeContent } from "@/components/ResumeContent";

export const metadata = {
  title: "Resume — Rohan Parmar",
  description: "Resume and production experience of Rohan Parmar, Founding Engineer (SDE-1) at BuildBit. Distributed systems, Node.js, Go, PostgreSQL, Redis, Kafka, AWS, and HIPAA/GDPR security.",
};

export default function ResumePage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <ResumeContent />
      <Footer />
    </main>
  );
}
