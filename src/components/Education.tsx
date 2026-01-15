import { motion } from "framer-motion";
import { GraduationCap, CalendarDays, MapPinned, BadgeCheck, ExternalLink, BookOpen } from "lucide-react";

const education = [
  {
    school: "Forbes College",
    schoolUrl: "https://forbescollege.edu.np/",
    degree: "Bachelor's in Computer Science",
    period: "2022 - 2026",
    type: "Bachelors",
    location: "Bharatpur, Nepal",
    affiliation: "Affiliated with Asia Pacific University (APU)",
    affiliationUrl: "https://www.apu.edu.my/",
    status: "In Progress",
    highlights: ["Cybersecurity Focus", "Digital Forensics", "Network Security"]
  },
  {
    school: "Orchid Science College",
    degree: "Computer Science",
    period: "2020 - 2022",
    type: "College",
    location: "Bharatpur, Nepal",
    status: "Completed",
    highlights: ["Programming", "Database Management", "Web Development"]
  },
  {
    school: "Lyceum International Model School",
    degree: "High School",
    period: "2007 - 2020",
    type: "School",
    location: "Ratnanagar, Nepal",
    status: "Completed",
    highlights: ["Science Stream", "Mathematics", "Computer Studies"]
  }
];

export const Education = () => {
  return (
    <section className="py-8 sm:py-12">
      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 px-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
        >
          <BookOpen className="w-4 h-4" />
          Academic Journey
        </motion.div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
          Education &
          <span className="block text-accent">Background</span>
        </h1>
        
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Academic qualifications and formal training that form the foundation of my cybersecurity expertise.
        </p>
      </motion.div>

      {/* Education Cards */}
      <div className="max-w-4xl mx-auto px-4 space-y-6">
        {education.map((edu, index) => (
          <motion.div
            key={edu.school}
            initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="group"
          >
            <motion.div 
              className="relative bg-card/80 backdrop-blur-xl border border-border rounded-2xl p-6 sm:p-8 hover:border-accent/40 transition-all duration-300 overflow-hidden"
              whileHover={{ y: -4 }}
            >
              {/* Accent line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-primary" />
              
              {/* Status Badge */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
                {edu.status === "Completed" ? (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span className="text-xs font-semibold">Completed</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    >
                      <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full" />
                    </motion.div>
                    <span className="text-xs font-semibold">In Progress</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex items-start gap-4">
                <motion.div 
                  className="p-3 sm:p-4 bg-gradient-to-br from-accent/20 to-primary/10 rounded-xl border border-accent/20 flex-shrink-0"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-accent" />
                </motion.div>
                
                <div className="flex-1 min-w-0 pr-20 sm:pr-28">
                  {/* School Name */}
                  {edu.schoolUrl ? (
                    <a 
                      href={edu.schoolUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-lg sm:text-xl font-bold text-foreground hover:text-accent transition-colors group/link"
                    >
                      {edu.school}
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                    </a>
                  ) : (
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">{edu.school}</h3>
                  )}
                  
                  {/* Degree */}
                  <p className="text-foreground font-semibold mt-1">{edu.degree}</p>
                  
                  {/* Affiliation */}
                  {edu.affiliation && (
                    <div className="mt-3 p-2.5 bg-muted/50 rounded-lg border border-border inline-flex items-center gap-2">
                      <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
                      {edu.affiliationUrl ? (
                        <a 
                          href={edu.affiliationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {edu.affiliation}
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground">{edu.affiliation}</span>
                      )}
                    </div>
                  )}
                  
                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <CalendarDays className="w-4 h-4" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPinned className="w-4 h-4" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                  
                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {edu.highlights.map((highlight, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + idx * 0.05 }}
                        className="px-2.5 py-1 text-xs font-medium bg-muted text-foreground rounded-md border border-border"
                      >
                        {highlight}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
