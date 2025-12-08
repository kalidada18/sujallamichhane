
import { motion } from "framer-motion";
import { GraduationCap, CalendarDays, Clock, MapPinned, BadgeCheck, ExternalLink } from "lucide-react";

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
    school: "Orchid Science College of Science and Management",
    degree: "Computer Science",
    period: "2020 - 2022",
    type: "College",
    location: "Bharatpur, Nepal",
    status: "Completed",
    highlights: ["Programming Fundamentals", "Database Management", "Web Development"]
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
    <section className="py-8">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-muted border border-border rounded-full px-6 py-2 mb-6"
          >
            <GraduationCap className="h-5 w-5 text-foreground" />
            <span className="text-foreground font-medium">Academic Journey</span>
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Education
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Academic qualifications and formal training that form the foundation of my cybersecurity expertise
          </p>
          <motion.div 
            className="w-32 h-1 bg-foreground mx-auto mt-8 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 128 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
          ></motion.div>
        </motion.div>

        <div className="max-w-5xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-border transform md:translate-x-[-0.5px] rounded-full"></div>
          
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`mb-16 relative md:flex ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className="md:w-1/2"></div>
              
              {/* Timeline dot */}
              <motion.div 
                className="absolute left-0 md:left-1/2 top-6 h-6 w-6 rounded-full border-4 border-background bg-foreground transform translate-x-[-11px] md:translate-x-[-12px] z-10"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                whileHover={{ scale: 1.2 }}
              ></motion.div>
              
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'} pl-8`}>
                <motion.div 
                  className="group bg-card border border-border p-6 sm:p-8 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300"
                  whileHover={{ y: -4 }}
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="bg-foreground p-2.5 sm:p-3 rounded-xl text-background">
                        <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        {edu.schoolUrl ? (
                          <a 
                            href={edu.schoolUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-lg sm:text-xl font-bold text-foreground mb-1 hover:underline inline-flex items-center gap-2"
                          >
                            {edu.school}
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        ) : (
                          <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                            {edu.school}
                          </h3>
                        )}
                        <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 bg-muted text-foreground rounded-full">
                          {edu.type}
                        </span>
                      </div>
                    </div>
                    
                    {edu.status === "Completed" ? (
                      <div className="flex items-center gap-1 text-green-700 bg-green-50 dark:bg-green-900/30 dark:text-green-400 px-3 py-1 rounded-full">
                        <BadgeCheck className="h-4 w-4" />
                        <span className="text-xs sm:text-sm font-medium">Completed</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-amber-700 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400 px-3 py-1 rounded-full">
                        <motion.div
                          animate={{ rotateZ: [0, 360] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <Clock className="h-4 w-4" />
                        </motion.div>
                        <span className="text-xs sm:text-sm font-medium">In Progress</span>
                      </div>
                    )}
                  </div>

                  <p className="text-foreground text-base sm:text-lg font-semibold mb-3">{edu.degree}</p>
                  
                  {edu.affiliation && (
                    <div className="flex items-start gap-2 text-foreground text-xs sm:text-sm mb-4 p-2.5 sm:p-3 bg-muted rounded-lg">
                      <ExternalLink className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      {edu.affiliationUrl ? (
                        <a 
                          href={edu.affiliationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline transition-colors"
                        >
                          {edu.affiliation}
                        </a>
                      ) : (
                        <span>{edu.affiliation}</span>
                      )}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4 text-muted-foreground text-xs sm:text-sm mb-4">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPinned className="h-4 w-4" />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  {edu.highlights && (
                    <div className="mt-4">
                      <p className="text-muted-foreground text-sm mb-2 font-medium">Key Highlights:</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.highlights.map((highlight, idx) => (
                          <span 
                            key={idx}
                            className="text-xs bg-muted text-foreground px-3 py-1 rounded-full"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
