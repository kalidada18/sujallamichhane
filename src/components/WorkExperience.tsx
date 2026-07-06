import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useRef } from "react";

const experiences = [
  {
    company: "CryptoGen Nepal",
    role: "SOC Analyst",
    period: "Apr 2026 - Present",
    location: "Kathmandu, Nepal",
    type: "Full-time",
    highlights: [
      "24/7 security monitoring using FortiSIEM, LogRhythm, and LogPoint platforms",
      "SOC L1 analyst responsibilities: alert triage, initial investigation, and escalation",
      "Security orchestration and automated response with FortiSOAR",
      "FortiSOAR playbook creation for automated incident response workflows",
      "Log analysis and correlation for threat detection across network infrastructure",
      "Daily, monthly, and quarterly security reporting and metrics",
      "Threat intelligence gathering and OSINT investigations",
      "Applying MITRE ATT&CK framework for threat analysis and TTPs identification",
      "Incident detection, analysis, response, and report submission",
    ],
    companyUrl: "https://cryptogennepal.com",
  },
  {
    company: "CryptoGen Nepal",
    role: "Security Operation Intern",
    period: "Dec 2025 - Mar 2026",
    location: "Kathmandu, Nepal",
    type: "Internship · Completed",
    highlights: [
      "24/7 security monitoring and alert triage",
      "FortiSOAR playbook creation for automated incident response",
      "Log analysis and correlation for threat detection",
      "Threat intelligence gathering and OSINT investigations",
      "MITRE ATT&CK framework application for threat analysis",
    ],
    companyUrl: "https://cryptogennepal.com",
  },
];

export const WorkExperience = ({ showHeader = true }: { showHeader?: boolean }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section ref={sectionRef} className={showHeader ? "py-24 sm:py-32 relative" : "py-8 relative"}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Section header */}
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12 sm:mb-16 border-b border-foreground/10 pb-6"
          >
            <h2 className="font-display font-semibold lowercase tracking-[-0.03em] text-3xl sm:text-4xl md:text-5xl text-foreground">
              experience<span className="text-accent">.</span>
            </h2>
          </motion.div>
        )}

        {/* Timeline — hairline rail, no cards */}
        <div className="space-y-16 sm:space-y-20">
          {experiences.map((exp, index) => {
            const num = String(index + 1).padStart(2, "0");
            return (
              <motion.article
                key={`${exp.company}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.12 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
              >
                {/* Left rail: index + meta */}
                <div className="lg:col-span-4">
                  <div className="flex items-baseline gap-4 mb-5">
                    <span className="text-[0.7rem] font-mono uppercase tracking-[0.24em] text-muted-foreground/50">
                      {num}
                    </span>
                    <span className="inline-flex items-center text-[0.6rem] font-mono uppercase tracking-[0.22em] text-accent">
                      {exp.type}
                    </span>
                  </div>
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
                  <p className="text-[0.72rem] font-mono uppercase tracking-[0.2em] text-muted-foreground/60">
                    {exp.period}
                  </p>
                  <p className="text-[0.72rem] text-muted-foreground/70 mt-1">
                    {exp.location}
                  </p>
                </div>

                {/* Right: responsibilities as hairline-divided list */}
                <div className="lg:col-span-8 lg:border-l lg:border-foreground/10 lg:pl-10">
                  <ul className="divide-y divide-foreground/[0.07]">
                    {exp.highlights.map((highlight, hIndex) => (
                      <li
                        key={hIndex}
                        className="group flex items-baseline gap-4 py-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span className="text-[0.62rem] font-mono tabular-nums text-muted-foreground/40 pt-0.5">
                          {String(hIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
