import { motion } from "framer-motion";
import { GraduationCap, CalendarDays, MapPin, ExternalLink, BookOpen } from "lucide-react";

const education = [
  {
    school: "Forbes College",
    schoolUrl: "https://forbescollege.edu.np/",
    degree: "Bachelor's in Computer Science",
    period: "2022 - 2026",
    location: "Bharatpur, Nepal",
    affiliation: "Affiliated with Asia Pacific University (APU)",
    affiliationUrl: "https://www.apu.edu.my/",
    status: "In Progress",
  },
  {
    school: "Orchid Science College",
    degree: "Computer Science",
    period: "2020 - 2022",
    location: "Bharatpur, Nepal",
    status: "Completed",
  },
  {
    school: "Lyceum International Model School",
    degree: "High School",
    period: "2007 - 2020",
    location: "Ratnanagar, Nepal",
    status: "Completed",
  }
];

export const Education = () => {
  return (
    <section className="py-12 sm:py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 px-4"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-muted-foreground text-xs font-medium mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          Academic Background
        </div>
        
        <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-3">
          Education
        </h2>
        
        <p className="text-muted-foreground text-sm max-w-md mx-auto">
          Formal education and qualifications in computer science and cybersecurity.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="max-w-2xl mx-auto px-4">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />
          
          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.school}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="relative pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-1 w-4 h-4 rounded-full bg-background border-2 border-border flex items-center justify-center">
                  <div className={`w-2 h-2 rounded-full ${edu.status === "In Progress" ? "bg-amber-500" : "bg-muted-foreground"}`} />
                </div>
                
                {/* Card */}
                <div className="group">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    {edu.schoolUrl ? (
                      <a 
                        href={edu.schoolUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-semibold text-foreground hover:text-accent transition-colors inline-flex items-center gap-1.5"
                      >
                        {edu.school}
                        <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ) : (
                      <h3 className="text-base font-semibold text-foreground">{edu.school}</h3>
                    )}
                    
                    {edu.status === "In Progress" && (
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
                        Current
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-foreground/80 mb-2">{edu.degree}</p>
                  
                  {edu.affiliation && (
                    <p className="text-xs text-muted-foreground mb-2">
                      {edu.affiliationUrl ? (
                        <a 
                          href={edu.affiliationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-foreground transition-colors"
                        >
                          {edu.affiliation} ↗
                        </a>
                      ) : (
                        edu.affiliation
                      )}
                    </p>
                  )}
                  
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <CalendarDays className="w-3 h-3" />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {edu.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
