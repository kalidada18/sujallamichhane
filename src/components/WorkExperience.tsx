import { motion, useScroll } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useRef } from "react";
import { SectionHeader } from "@/components/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

const experiences = [
  {
    company: "CryptoGen Nepal",
    role: "SOC Analyst",
    period: "Sep 2026 – Present",
    location: "Nepal · 7+ Class A and B banks",
    type: "Full-time · 24/7 rotating shifts",
    highlights: [
      "Deliver 24/7 monitoring, alert triage, and escalation for 7+ Class A and B banks",
      "Tune SIEM correlation rules and author MITRE ATT&CK-mapped detections",
      "Build custom log parsers with field extraction and normalization",
      "Run hypothesis-driven threat hunts for APT activity and emerging threats",
      "Analyze FortiGate, Palo Alto, and Barracuda alerts for malicious traffic",
      "Investigate endpoint threats in CrowdStrike Falcon, SentinelOne, and Microsoft Defender",
      "Monitor Microsoft 365 alerts for suspicious sign-ins and phishing",
      "Run dark web and threat intelligence monitoring with IOC enrichment",
      "Administer Red Hat Linux servers and security tooling in Docker containers",
      "Own incident tickets from triage through containment recommendations and closure",
    ],
    companyUrl: "https://cryptogennepal.com",
  },
  {
    company: "National Cyber Security Center",
    role: "Security Analyst",
    period: "3-month contract",
    location: "Delivered through CryptoGen Nepal",
    type: "Contract project",
    highlights: [
      "Performed security monitoring and alert analysis",
      "Escalated incidents for the National Cyber Security Center",
      "Delivered the engagement as part of a CryptoGen Nepal project",
    ],
    companyUrl: "https://cryptogennepal.com",
  },
  {
    company: "CryptoGen Nepal",
    role: "Security Operations Analyst Trainee",
    period: "May 2026 – Aug 2026",
    location: "Banking and financial clients",
    type: "Full-time · 24/7 rotating shifts",
    highlights: [
      "Handled live alert triage and escalation across LogRhythm, FortiSIEM, and LogPoint",
      "Tuned detection rules and wrote new SIEM rules under senior analyst review",
      "Correlated network, endpoint, and application logs to MITRE ATT&CK patterns",
    ],
    companyUrl: "https://cryptogennepal.com",
  },
  {
    company: "CryptoGen Nepal",
    role: "Security Operations Intern",
    period: "Dec 2025 – May 2026",
    location: "Nepal",
    type: "Apprenticeship · Completed",
    highlights: [
      "Monitored and triaged alerts across LogRhythm, FortiSIEM, and LogPoint",
      "Escalated confirmed incidents according to SOC runbooks",
      "Supported endpoint investigations and IOC enrichment",
      "Drafted incident documentation and contributed to weekly security reviews",
    ],
    companyUrl: "https://cryptogennepal.com",
  },
];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
};

const rowVariants = {
  hidden: { opacity: 0, x: 18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE } },
};

/**
 * Responsibilities list with a rail that draws itself in sync with scroll.
 * The red line is the career timeline: it fills downward as the reader moves
 * through each entry, so progress on screen matches progress in the story.
 */
const TimelineList = ({ highlights }: { highlights: string[] }) => {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <div ref={listRef} className="relative">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 top-0 hidden w-px bg-foreground/10 lg:block"
      />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: scrollYProgress }}
        className="absolute bottom-0 left-0 top-0 hidden w-px origin-top bg-accent lg:block"
      />
      <motion.ul
        variants={listVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.12 }}
        className="divide-y divide-foreground/[0.07] lg:pl-10"
      >
        {highlights.map((highlight, hIndex) => (
          <motion.li
            key={hIndex}
            variants={rowVariants}
            className="group flex items-baseline gap-4 py-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="pt-0.5 text-[0.62rem] font-mono tabular-nums text-muted-foreground/70 transition-colors group-hover:text-accent">
              {String(hIndex + 1).padStart(2, "0")}
            </span>
            <span className="leading-relaxed transition-transform duration-300 ease-out group-hover:translate-x-1">
              {highlight}
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
};

export const WorkExperience = ({ showHeader = true }: { showHeader?: boolean }) => {
  return (
    <section className={showHeader ? "py-24 sm:py-32 relative" : "py-8 relative"}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {showHeader && (
          <SectionHeader
            title={
              <>
                experience<span className="text-accent">.</span>
              </>
            }
          />
        )}

        <div className="space-y-16 sm:space-y-20">
          {experiences.map((exp, index) => (
            <article key={`${exp.company}-${index}`} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              {/* Left rail: role meta */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="lg:col-span-4"
              >
                <p className="mb-5 inline-flex items-center text-[0.6rem] font-mono uppercase tracking-[0.22em] text-accent">
                  {exp.type}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-3">
                  {exp.role}
                </h3>
                <div className="flex items-center gap-2 mb-1">
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-foreground/80 hover:text-accent transition-colors"
                  >
                    {exp.company}
                    <ExternalLink className="h-3 w-3 opacity-60 transition-opacity group-hover:opacity-100" strokeWidth={1.5} />
                  </a>
                </div>
                <p className="text-[0.72rem] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                  {exp.period}
                </p>
                <p className="text-[0.72rem] text-muted-foreground mt-1">
                  {exp.location}
                </p>
              </motion.div>

              {/* Right: responsibilities */}
              <div className="lg:col-span-8">
                <TimelineList highlights={exp.highlights} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
