import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Shield,
  Mail,
} from "lucide-react";
import profileImage from "@/assets/sujal-profile.webp";

type Highlight = {
  title: string;
  description: string;
};

type SocialLink = {
  label: string;
  handle: string;
  href: string;
  icon: LucideIcon;
};

const highlights: Highlight[] = [
  {
    title: "Current Role",
    description:
      "Security Operations Intern at CryptoGen Nepal — 24/7 monitoring with FortiSIEM, Wazuh, and FortiSOAR.",
  },
  {
    title: "Certifications",
    description:
      "Certified Ethical Hacker (CEH) v13 from EC-Council · Cybersecurity professional with hands-on SOC experience.",
  },
  {
    title: "Availability",
    description:
      "Open to SOC Analyst, Blue Team, Red Team, and Penetration Testing roles · Remote & on-site.",
  },
];

const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    handle: "Sujal Lamichhane",
    href: "https://www.linkedin.com/in/sujal-lamichhane/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    handle: "sujal-lamichhane",
    href: "https://github.com/sujallamichhane",
    icon: Github,
  },
  {
    label: "Email",
    handle: "contact@sujalamichhane.com.np",
    href: "mailto:contact@sujalamichhane.com.np",
    icon: Mail,
  },
];

const listVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
    },
  },
};

export function GlassmorphismPortfolioBlock() {
  return (
    <section className="w-full py-16 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-foreground/[0.06]" style={{
          background: 'hsl(var(--card) / 0.35)',
          backdropFilter: 'blur(40px) saturate(1.6)',
          WebkitBackdropFilter: 'blur(40px) saturate(1.6)',
          boxShadow: '0 8px 60px hsl(var(--foreground) / 0.04), inset 0 1px 0 hsl(var(--foreground) / 0.06)',
        }}>
          {/* Glass gradient overlay */}
          <div
            className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full opacity-[0.07]"
            style={{ background: 'radial-gradient(circle, hsl(var(--accent)), transparent 70%)' }}
          />

          <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_340px] lg:gap-12">
            {/* Left column - Main content */}
            <div className="flex flex-col justify-between gap-8">
              <Badge
                variant="secondary"
                className="w-fit gap-1.5 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
              >
                <Shield className="h-3 w-3" />
                Portfolio Insight
              </Badge>

              <div className="space-y-4">
                <h2 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl font-display">
                  Sujal Lamichhane, Certified Ethical Hacker & Cybersecurity Professional
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Security operations professional with hands-on experience in SIEM monitoring, 
                  threat intelligence, and incident response. Building open-source security 
                  frameworks and contributing to safer digital ecosystems.
                </p>
              </div>

              {/* Highlights grid */}
              <motion.ul
                variants={listVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="grid gap-4 sm:grid-cols-3"
              >
                {highlights.map((item, index) => (
                  <motion.li key={index} variants={itemVariants}>
                    <div className="h-full rounded-2xl border border-foreground/[0.06] p-4" style={{
                      background: 'hsl(var(--card) / 0.5)',
                      backdropFilter: 'blur(16px)',
                    }}>
                      <h3 className="mb-1.5 text-sm font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  onClick={() =>
                    window.open("/projects", "_self")
                  }
                  className="h-12 w-full gap-2 rounded-full px-8 text-sm uppercase tracking-[0.2em] transition-all hover:shadow-lg sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  View projects
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Right column - Profile card */}
            <div className="flex flex-col gap-6">
              <div className="overflow-hidden rounded-2xl border border-foreground/[0.06]" style={{
                background: 'hsl(var(--card) / 0.5)',
                backdropFilter: 'blur(24px)',
              }}>
                <div className="p-6 text-center">
                  {/* Avatar with glow */}
                  <div className="relative mx-auto mb-4 h-24 w-24">
                    <div className="absolute inset-0 rounded-full bg-accent/20 blur-xl" />
                    <img
                      src={profileImage}
                      alt="Sujal Lamichhane"
                      className="relative h-24 w-24 rounded-full border-2 border-accent/30 object-cover"
                    />
                  </div>

                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-foreground font-display">
                      Sujal Lamichhane
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      CEH · Security Operations · Blue Team
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Passionate about building resilient security infrastructure 
                    and protecting organizations from cyber threats.
                  </p>
                </div>

                {/* Social links */}
                <div className="border-t border-foreground/[0.06]">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-5 py-3 transition-colors hover:bg-foreground/[0.04] border-b border-foreground/[0.04] last:border-b-0"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/[0.08] bg-muted/50">
                            <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="text-xs font-medium text-foreground">
                              {social.label}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              {social.handle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}