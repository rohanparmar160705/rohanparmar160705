import profile from "@/data/profile.json";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: profile.contacts.github,
    icon: <Github size={15} strokeWidth={1.5} aria-hidden />,
  },
  {
    label: "LinkedIn",
    href: profile.contacts.linkedin,
    icon: <Linkedin size={15} strokeWidth={1.5} aria-hidden />,
  },
  {
    label: "Email",
    href: profile.contacts.mailto,
    icon: <Mail size={15} strokeWidth={1.5} aria-hidden />,
  },
  {
    label: "Phone",
    href: `tel:${profile.contacts.phone.replace(/\s+/g, "")}`,
    icon: <Phone size={15} strokeWidth={1.5} aria-hidden />,
  },
];

export function Footer() {
  return (
    <footer
      style={{ borderTop: "1px solid var(--border)" }}
      className="w-full px-6 md:px-12 py-8"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-0">
          <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", letterSpacing: "0.04em", color: "var(--text-muted)", lineHeight: 1 }}>
            © 2026 {profile.name}
          </span>
          <span aria-hidden className="hidden sm:inline" style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--text-muted)", opacity: 0.6, margin: "0 6px" }}>·</span>
          <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", letterSpacing: "0.04em", color: "var(--text-muted)", lineHeight: 1 }}>
            Backend &amp; Distributed Systems Engineer
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-5">
          {socialLinks.map(({ label, href, icon }) => {
            const isExternal = href.startsWith("http");
            return (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="flex items-center gap-1.5 no-underline link-hover"
              >
                {icon}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
