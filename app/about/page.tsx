import { Footer } from "@/components/Footer";
import { AboutContent } from "@/components/AboutContent";

export const metadata = {
  title: "About — Rohan Parmar",
  description: "Rohan Parmar is a Founding Engineer (SDE-1) at BuildBit building HIPAA-compliant telehealth, ERP/carrier integrations, AI platforms, and distributed backend systems.",
};

export default function AboutPage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <AboutContent />
      <Footer />
    </main>
  );
}
