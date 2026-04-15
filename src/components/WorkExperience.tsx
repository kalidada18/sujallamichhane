import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useRef } from "react";

const experiences = [
  {
    company: "CryptoGen Nepal",
    role: "Security Operation Intern",
    period: "December 2025 - Present",
    location: "Kathmandu, Nepal",
    type: "Internship",
    highlights: [
      "24/7 security monitoring using FortiSIEM and Wazuh SIEM platforms",
      "Security orchestration and automated response with FortiSOAR",
      "FortiSOAR playbook creation for automated incident response workflows",
      "Log analysis and correlation for threat detection across network infrastructure",
      "Threat intelligence gathering and OSINT investigations",
      "Applying MITRE ATT&CK framework for threat analysis and TTPs identification",
      "Incident detection, analysis, response, and report submission"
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
          <div className="mb-14 sm:mb-18">
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-4">Career</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight lowercase font-display">
              experience<span className="text-accent">.</span>
            </h2>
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
                      <span className="glass-tag text-[0.7rem]">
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
                      className="text-sm text-muted-foreground flex items-start gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + hIndex * 0.05 }}
                    >
                      <span className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span className="leading-relaxed">{highlight}</span>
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
