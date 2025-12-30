import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import cryptogenLogo from "@/assets/cryptogen-logo.png";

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
    period: "December 2024 - Present",
    location: "Kathmandu, Nepal",
    type: "Internship",
    highlights: [
      "Monitoring security events and alerts using SIEM tools",
      "Assisting in incident detection, analysis, and response",
      "Supporting SOC team with threat intelligence and log analysis"
    ],
    companyUrl: "https://cryptogennepal.com",
    logo: cryptogenLogo
  }
];

export const WorkExperience = () => {
  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Professional Experience</h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto px-4">
            Career journey and professional achievements
          </p>
          <div className="w-24 h-1 bg-foreground mx-auto mt-6 rounded-full"></div>
        </motion.div>

        {experiences.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative flex items-start gap-6 mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-foreground rounded-full border-4 border-background md:-translate-x-1/2 z-10" />

                {/* Content card */}
                <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <div className="bg-card border border-border p-6 rounded-xl shadow-soft hover:shadow-medium transition-shadow duration-300">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {exp.logo && (
                          <img 
                            src={exp.logo} 
                            alt={`${exp.company} logo`} 
                            className="w-10 h-10 object-contain rounded"
                          />
                        )}
                        <div>
                          {exp.companyUrl ? (
                            <a
                              href={exp.companyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-lg font-bold text-foreground hover:text-primary transition-colors"
                            >
                              {exp.company}
                            </a>
                          ) : (
                            <h3 className="text-lg font-bold text-foreground">{exp.company}</h3>
                          )}
                          <p className="text-primary font-medium">{exp.role}</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-muted text-muted-foreground">
                        {exp.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-4">
                      <span>{exp.period}</span>
                      <span>•</span>
                      <span>{exp.location}</span>
                    </div>

                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, hIndex) => (
                        <li key={hIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-foreground mt-1.5">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
