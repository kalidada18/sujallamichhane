import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, MapPin } from "lucide-react";
import { CaseSheet, ExhibitHeading, Stamp } from "@/components/dossier";

const experiences = [
  {
    company: "CryptoGen Nepal",
    role: "SOC Analyst",
    period: "Apr 2026 - Present",
    location: "Kathmandu, Nepal",
    type: "Full-time",
    status: "On duty",
    tone: "evidence" as const,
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
    status: "Closed",
    tone: "muted" as const,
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
  const reduce = useReducedMotion();

  return (
    <section className={showHeader ? "py-24 sm:py-32" : "py-8"} aria-label="Service record">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        {showHeader && (
          <ExhibitHeading
            tab="Exhibit D — Service Record"
            evidenceId="EX-EXPERIENCE-01"
            title="service record."
            italicWord="record"
            note="entered as filed"
          />
        )}

        {/* Filed chronology — hairline rail, one case sheet per posting */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-[10px] sm:left-[14px] top-1 bottom-1 w-px bg-border"
          />

          <div className="space-y-8 sm:space-y-10">
            {experiences.map((exp, index) => (
              <motion.article
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: reduce ? 0 : index * 0.1 }}
                className="relative pl-8 sm:pl-12"
              >
                {/* filing node — square, never a pill */}
                <span
                  aria-hidden="true"
                  className="absolute left-[6px] sm:left-[10px] top-8 h-[9px] w-[9px] border border-accent bg-background"
                />

                <CaseSheet hover className="p-5 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                    <span className="evidence-id">EX-POST-0{index + 1}</span>
                    <Stamp tone={exp.tone} tilt={index === 0 ? -2 : 1.5}>
                      <span className="text-[0.62rem]">{exp.status}</span>
                    </Stamp>
                  </div>

                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.24em] text-foreground">
                    {exp.period}
                  </p>
                  <p className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
                    {exp.type}
                  </p>

                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-medium lowercase tracking-tight text-foreground">
                    {exp.role}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm text-foreground underline decoration-border decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {exp.company}
                      <ExternalLink
                        className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                    <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>

                  <div className="file-rule mt-5 mb-1" aria-hidden="true" />
                  <ul className="divide-y divide-border/60">
                    {exp.highlights.map((highlight, hIndex) => (
                      <li
                        key={hIndex}
                        className="flex items-baseline gap-4 py-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span className="font-mono text-[0.62rem] tabular-nums text-accent/80 pt-0.5">
                          {String(hIndex + 1).padStart(2, "0")}
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CaseSheet>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
