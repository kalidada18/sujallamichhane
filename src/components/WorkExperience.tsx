import { motion, useInView } from "framer-motion";
import { Briefcase, MapPin, Calendar, ExternalLink } from "lucide-react";
import cryptogenLogo from "@/assets/cryptogen-logo.png";
import { useRef } from "react";

// Add work experience entries here when available
const experiences: {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  companyUrl?: string;
  logo?: string;
}[] = [
  {
    company: "CryptoGen Nepal",
    role: "Security Operation Intern",
    period: "December 2025 - Present",
    location: "Kathmandu, Nepal",
    type: "Internship",
    highlights: [
      "24/7 security monitoring using FortiSIEM and Wazuh SIEM platforms",
      "Security orchestration and automated response with FortiSOAR",
      "Log analysis and correlation for threat detection",
      "Threat intelligence gathering and OSINT investigations",
      "Applying MITRE ATT&CK framework for threat analysis and TTPs identification",
      "Incident detection, analysis, response, and report submission"
    ],
    companyUrl: "https://cryptogennepal.com",
    logo: cryptogenLogo
  }
];

export const WorkExperience = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 md:py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/20" />
      
      <div className="responsive-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          {/* Section badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50 backdrop-blur-sm mb-6"
          >
            <Briefcase className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Career Journey</span>
          </motion.div>
          
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Professional Experience
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            Career journey and professional achievements
          </motion.p>
        </motion.div>

        {experiences.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="p-6 rounded-full bg-muted mb-6">
              <Briefcase className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Open to Opportunities</h3>
            <p className="text-muted-foreground max-w-md">
              Currently seeking professional opportunities in cybersecurity. 
              Feel free to reach out for collaborations or job opportunities.
            </p>
          </motion.div>
        ) : (
          <div className="relative max-w-4xl mx-auto px-2 sm:px-0">
            {/* Timeline line with gradient */}
            <motion.div 
              className="absolute left-2 sm:left-4 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-1/2 origin-top"
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <div className="h-full bg-gradient-to-b from-primary/50 via-accent/30 to-transparent" />
            </motion.div>

            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${index}`}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                className={`relative flex items-start gap-6 mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot with pulse */}
                <div className="absolute left-2 sm:left-4 md:left-1/2 md:-translate-x-1/2 z-10">
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary/30"
                    animate={isInView ? {
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5]
                    } : {}}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                  />
                  <div className="w-3 h-3 sm:w-4 sm:h-4 bg-primary rounded-full border-2 sm:border-4 border-background relative" />
                </div>

                {/* Content card */}
                <div className={`ml-8 sm:ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <motion.div 
                    className="glass-card-enhanced group"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {exp.logo && (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/logo"
                          >
                            <div className="relative">
                              <motion.div
                                className="absolute inset-0 bg-primary/20 rounded-lg"
                                whileHover={{ scale: 1.1 }}
                              />
                              <img 
                                src={exp.logo} 
                                alt={`${exp.company} logo`} 
                                className="w-12 h-12 object-contain rounded-lg relative z-10"
                              />
                            </div>
                          </a>
                        )}
                        <div>
                          <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                          <div className="flex items-center gap-2">
                            <span className="text-primary font-medium">{exp.company}</span>
                            {exp.companyUrl && (
                              <a 
                                href={exp.companyUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20">
                        {exp.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, hIndex) => (
                        <motion.li 
                          key={hIndex} 
                          className="text-sm text-muted-foreground flex items-start gap-2"
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.6 + hIndex * 0.05 }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>{highlight}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
