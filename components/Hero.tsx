import profile from "@/data/profile.json";
import Image from "next/image";

const HERO_METRICS = [
  { value: "9 / 18", label: "Wellma JEV tools & jailbreak suites" },
  { value: "10,000+", label: "HIPAA FCM pushes · 0 video leaks" },
  { value: "9 / 11", label: "PostNord methods & Jest tariff suites" },
  { value: "99.6%", label: "Postgres cut · ~60% LLM saved" },
  { value: "~30%", label: "Revenue undercount fixed · 0 double payouts" },
  { value: "90%+", label: "Kafka DB write-load cut (<100ms)" },
];

export function Hero() {
  return (
    <section className="w-full px-6 md:px-12 pt-20 pb-20">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl flex flex-col gap-6">

          {/* Availability + Passport Avatar */}
          <div className="flex items-center gap-3.5">
            <div
              className="relative h-11 w-11 rounded-full overflow-hidden shrink-0"
              style={{ border: "1px solid var(--border-strong)" }}
            >
              <Image
                src="/images/rohan-passport.jpg"
                alt={profile.name}
                fill
                sizes="44px"
                style={{ objectFit: "cover", objectPosition: "center top" }}
                priority
              />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span
                  className="animate-ping [animation-iteration-count:3] absolute inline-flex h-full w-full rounded-full opacity-60"
                  style={{ backgroundColor: "#22c55e" }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ backgroundColor: "#22c55e" }}
                />
              </span>
              <span
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                }}
              >
                {profile.title} at {profile.employer} · Open to remote SDE-1
              </span>
            </div>
          </div>

          {/* Headline — rendered immediately in SSR HTML for 0ms LCP delay */}
          <h1
            style={{
              fontFamily: "var(--font-dm-serif-display)",
              fontSize: "clamp(28px, 4vw, 42px)",
              lineHeight: 1.2,
              fontWeight: 400,
              color: "var(--text)",
              letterSpacing: "-0.01em",
              margin: 0,
            }}
          >
            {profile.headline}
          </h1>

          {/* Intro */}
          <p
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "16px",
              lineHeight: 1.7,
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            I&apos;m {profile.name}, a {profile.title} at {profile.employer}. {profile.summary}{" "}
            Based in {profile.location}.
          </p>

        </div>

        {/* Production Metrics Strip */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mt-10 pt-8"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          {HERO_METRICS.map((m) => (
            <div
              key={m.label}
              style={{
                border: "1px solid var(--border)",
                borderRadius: "6px",
                padding: "12px 14px",
                background: "var(--bg-card)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-dm-serif-display)",
                  fontSize: "24px",
                  lineHeight: 1.15,
                  color: "var(--text)",
                  marginBottom: "4px",
                }}
              >
                {m.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "10px",
                  lineHeight: 1.4,
                  letterSpacing: "0.03em",
                  color: "var(--text-muted)",
                }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
