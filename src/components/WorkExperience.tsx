import { motion, useInView } from "framer-motion";
import { ExternalLink, Briefcase } from "lucide-react";
import { useRef } from "react";

const experiences = [
  {
    company: "CryptoGen Nepal",
    role: "SOC Analyst",
    period: "April 2026 - Present",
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
      "Incident detection, analysis, response, and report submission"
    ],
    companyUrl: "https://cryptogennepal.com"
  },
  {
    company: "CryptoGen Nepal",
    role: "Security Operation Intern",
    period: "December 2025 - March 2026",
    location: "Kathmandu, Nepal",
    type: "Internship · Completed",
    highlights: [
      "24/7 security monitoring and alert triage",
      "FortiSOAR playbook creation for automated incident response",
      "Log analysis and correlation for threat detection",
      "Threat intelligence gathering and OSINT investigations",
      "MITRE ATT&CK framework application for threat analysis"
    ],
    companyUrl: "https://cryptogennepal.com"
  }
];

export const WorkExperience = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="glass-section p-8 sm:p-12"
        >
          <div className="mb-14 sm:mb-18 flex items-start gap-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="hidden sm:flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 flex-shrink-0"
              style={{ background: 'hsl(var(--accent) / 0.08)' }}
            >
              <Briefcase className="h-6 w-6 text-accent" />
            </motion.div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-3">Career</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight lowercase font-display">
                experience<span className="text-accent">.</span>
              </h2>
            </div>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                className="border-t border-foreground/[0.08] pt-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground font-display">{exp.role}</h3>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.7rem] font-semibold border border-accent/20 text-accent" style={{ background: 'hsl(var(--accent) / 0.08)' }}>
                        {exp.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-accent font-semibold text-sm">{exp.company}</span>
                      {exp.companyUrl && (
                        <a 
                          href={exp.companyUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-accent transition-colors duration-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground sm:text-right">
                    <p className="font-medium">{exp.period}</p>
                    <p className="text-xs mt-0.5">{exp.location}</p>
                  </div>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {exp.highlights.map((highlight, hIndex) => (
                    <motion.li 
                      key={hIndex} 
                      className="text-sm text-muted-foreground flex items-start gap-3 group/item"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + hIndex * 0.05 }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/60 mt-2 flex-shrink-0 group-hover/item:bg-accent transition-colors" />
                      <span className="leading-relaxed group-hover/item:text-foreground transition-colors duration-300">{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
