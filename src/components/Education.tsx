import { motion } from "framer-motion";
import { CalendarDays, MapPinned, BadgeCheck, ExternalLink } from "lucide-react";

const education = [
  {
    school: "Forbes College",
    schoolUrl: "https://forbescollege.edu.np/",
    degree: "Bachelor's in Computer Science",
    period: "2022 - 2026",
    type: "Bachelors",
    location: "Bharatpur, Nepal",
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
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto mb-12 sm:mb-16 px-4"
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-foreground tracking-tight lowercase mb-4 font-display">
          education<span className="text-accent">.</span>
        </h1>
        
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl leading-relaxed">
          Academic qualifications and formal training that form the foundation of my cybersecurity expertise.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="max-w-4xl mx-auto px-4 relative">
        {/* Timeline line */}
        <div className="absolute left-[27px] sm:left-[31px] top-0 bottom-0 w-px bg-border hidden sm:block" />

        <div className="space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group relative"
            >
              {/* Timeline dot */}
              <div className="absolute left-[22px] sm:left-[26px] top-8 w-3 h-3 rounded-full border-2 border-accent bg-background z-10 hidden sm:block group-hover:scale-125 transition-transform" />

              <motion.div 
                className="glass-section p-6 sm:p-8 sm:ml-14 hover:border-accent/20 transition-all duration-300"
                whileHover={{ y: -2 }}
              >
                {/* Header row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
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
                    <p className="text-foreground/80 font-medium mt-1">{edu.degree}</p>
                    
                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <CalendarDays className="w-3.5 h-3.5" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPinned className="w-3.5 h-3.5" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="flex-shrink-0">
                    {edu.status === "Completed" ? (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold" style={{ background: 'hsl(var(--success) / 0.08)', borderColor: 'hsl(var(--success) / 0.2)', color: 'hsl(var(--success))' }}>
                        <BadgeCheck className="w-3.5 h-3.5" />
                        <span>Completed</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold" style={{ background: 'hsl(var(--warning) / 0.08)', borderColor: 'hsl(var(--warning) / 0.2)', color: 'hsl(var(--warning))' }}>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                          <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full" />
                        </motion.div>
                        <span>In Progress</span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {edu.highlights.map((highlight, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + idx * 0.05 }}
                      className="glass-tag text-xs"
                    >
                      {highlight}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
