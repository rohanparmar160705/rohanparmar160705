import { Footer } from "@/components/Footer";
import { WorkIndex } from "@/components/WorkIndex";

export const metadata = {
  title: "Work — Rohan Parmar",
  description: "Production engineering case studies across HIPAA telehealth, Nordic ERP and carrier integrations, AI media optimization, and real-time distributed systems.",
};

export default function WorkPage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <WorkIndex />
      <Footer />
    </main>
  );
}
