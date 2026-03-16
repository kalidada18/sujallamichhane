import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useRef } from "react";

const experiences = [
  {
    serial: "OPS_001",
    company: "CryptoGen Nepal",
    role: "security operation intern",
    period: "dec 2025 — present",
    location: "kathmandu, nepal",
    type: "internship",
    highlights: [
      "24/7 monitoring via FortiSIEM and Wazuh SIEM",
      "security orchestration with FortiSOAR",
      "log analysis and event correlation",
      "threat intelligence and OSINT operations",
      "MITRE ATT&CK framework for TTP identification",
      "incident detection, analysis, and response"
    ],
    companyUrl: "https://cryptogennepal.com"
  }
];

export const WorkExperience = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 md:py-36 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 sm:mb-20"
        >
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground mb-3">
            // operational log
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight lowercase font-mono mb-4">
            experience
          </h2>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
              className="border border-border bg-card p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 mb-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                  {exp.serial}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground border border-border px-2 py-0.5">
                  {exp.type}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 mt-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground lowercase font-mono">{exp.role}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-mono" style={{ color: "hsl(var(--terminal-green))" }}>{exp.company}</span>
                    {exp.companyUrl && (
                      <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
                <div className="text-xs font-mono text-muted-foreground text-right">
                  <p>{exp.period}</p>
                  <p>{exp.location}</p>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {exp.highlights.map((highlight, hIndex) => (
                  <motion.li 
                    key={hIndex} 
                    className="text-xs font-mono text-muted-foreground flex items-start gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + hIndex * 0.05 }}
                  >
                    <span className="text-accent mt-0.5">▸</span>
                    <span>{highlight}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
