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
    <section ref={sectionRef} className="py-20 sm:py-28 md:py-36 relative overflow-hidden">
      {/* Subtle vertical lines */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, hsl(var(--foreground)) 0px, hsl(var(--foreground)) 1px, transparent 1px, transparent 60px)`,
          backgroundSize: '60px 100%'
        }}
      />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="glass-section p-8 sm:p-12"
        >
          <div className="mb-12 sm:mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight lowercase mb-4">
              experience<span className="text-accent">.</span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg max-w-xl">
              Career journey and professional achievements in cybersecurity.
            </p>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                className="border-t border-foreground/10 pt-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-2xl sm:text-3xl font-bold text-foreground">{exp.role}</h3>
                      <span className="glass-tag">
                        {exp.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-accent font-semibold">{exp.company}</span>
                      {exp.companyUrl && (
                        <a 
                          href={exp.companyUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-accent transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground text-right">
                    <p>{exp.period}</p>
                    <p>{exp.location}</p>
                  </div>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {exp.highlights.map((highlight, hIndex) => (
                    <motion.li 
                      key={hIndex} 
                      className="text-sm text-muted-foreground flex items-start gap-2"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + hIndex * 0.05 }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>{highlight}</span>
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
