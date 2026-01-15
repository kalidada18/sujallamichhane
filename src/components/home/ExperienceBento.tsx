import { motion, useInView } from "framer-motion";
import { Briefcase, MapPin, Calendar, ExternalLink, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import cryptogenLogo from "@/assets/cryptogen-logo.png";

const experience = {
  company: "CryptoGen Nepal",
  role: "Security Operation Intern",
  period: "December 2025 - Present",
  location: "Kathmandu, Nepal",
  type: "Internship",
  highlights: [
    "24/7 security monitoring using FortiSIEM and Wazuh",
    "Security orchestration with FortiSOAR",
    "Incident detection, analysis, and response",
    "MITRE ATT&CK framework for threat analysis"
  ],
  companyUrl: "https://cryptogennepal.com",
  logo: cryptogenLogo
};

export const ExperienceBento = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="text-sm text-primary font-medium">Career</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2">Experience</h2>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-card/80 backdrop-blur-sm border border-border rounded-3xl p-6 sm:p-8 hover:border-primary/30 transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:items-start gap-5">
            {/* Company Logo */}
            <a
              href={experience.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0"
            >
              <div className="w-14 h-14 rounded-xl bg-muted/50 p-2 hover:bg-muted transition-colors">
                <img
                  src={experience.logo}
                  alt={experience.company}
                  className="w-full h-full object-contain"
                />
              </div>
            </a>

            {/* Content */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{experience.role}</h3>
                  <div className="flex items-center gap-2 text-primary">
                    <span className="font-medium">{experience.company}</span>
                    <a
                      href={experience.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
                <span className="inline-flex self-start px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
                  {experience.type}
                </span>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>{experience.period}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  <span>{experience.location}</span>
                </div>
              </div>

              {/* Highlights */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {experience.highlights.map((highlight, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span>{highlight}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* View Resume Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="text-center mt-6"
        >
          <Link
            to="/resume"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            View full resume
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceBento;
