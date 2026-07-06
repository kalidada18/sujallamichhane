import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

const education = [
  {
    school: "Forbes College",
    schoolUrl: "https://forbescollege.edu.np/",
    degree: "Bachelor's Degree in Computer Science (Cyber Security & Networking)",
    period: "2023 - 2026",
    location: "Bharatpur, Nepal",
    status: "Completed",
    highlights: ["Cybersecurity Focus", "Digital Forensics", "Network Security"],
  },
  {
    school: "Orchid Science College",
    degree: "Computer Science",
    period: "2020 - 2022",
    location: "Bharatpur, Nepal",
    status: "Completed",
    highlights: ["Programming", "Database Management", "Web Development"],
  },
  {
    school: "Lyceum International Model School",
    degree: "High School",
    period: "2007 - 2020",
    location: "Ratnanagar, Nepal",
    status: "Completed",
    highlights: ["Science Stream", "Mathematics", "Computer Studies"],
  },
];

export const Education = () => {
  return (
    <section className="py-8 sm:py-12">
      {/* Header — editorial, matches Hero / Projects language */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto mb-12 sm:mb-16 px-4 border-b border-foreground/10 pb-8"
      >
        <h1 className="font-display font-semibold lowercase tracking-[-0.03em] text-5xl sm:text-6xl md:text-7xl text-foreground mb-5">
          education<span className="text-accent">.</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
          The academic path behind the security work, from school through a cybersecurity-focused Computer Science degree.
        </p>
      </motion.div>

      {/* Timeline — hairline rail, restrained nodes */}
      <div className="max-w-4xl mx-auto px-4 relative">
        <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-foreground/10" />

        <div className="space-y-10 sm:space-y-12">
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group relative pl-9 sm:pl-12"
            >
              {/* Timeline node */}
              <span className="absolute left-0 top-1.5 flex h-[15px] w-[15px] sm:h-[19px] sm:w-[19px] items-center justify-center">
                <span className="h-2 w-2 rounded-full bg-accent ring-4 ring-accent/15 transition-transform duration-300 group-hover:scale-125" />
              </span>

              {/* Meta row: accent-slash period + location + status */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-3">
                <span className="text-[0.62rem] font-mono uppercase tracking-[0.22em] text-muted-foreground/80">
                  <span className="text-accent">/</span> {edu.period}
                </span>
                <span aria-hidden className="h-px w-4 bg-foreground/15" />
                <span className="inline-flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
                  <MapPin className="h-3 w-3" strokeWidth={1.75} />
                  {edu.location}
                </span>
                <span
                  className="ml-auto inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.58rem] font-mono uppercase tracking-[0.18em]"
                  style={{
                    background: "hsl(var(--success) / 0.08)",
                    borderColor: "hsl(var(--success) / 0.25)",
                    color: "hsl(var(--success))",
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {edu.status}
                </span>
              </div>

              {/* School */}
              {edu.schoolUrl ? (
                <a
                  href={edu.schoolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground transition-colors hover:text-accent"
                >
                  {edu.school}
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-40 transition-all group-hover:opacity-100 group-hover:rotate-45" />
                </a>
              ) : (
                <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground">
                  {edu.school}
                </h3>
              )}

              {/* Degree */}
              <p className="mt-1.5 text-[0.95rem] text-muted-foreground leading-relaxed max-w-2xl">
                {edu.degree}
              </p>

              {/* Highlights — hairline chips, one language with Projects */}
              <div className="mt-4 flex flex-wrap gap-2">
                {edu.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-lg border border-foreground/10 bg-foreground/[0.02] px-3 py-1.5 text-[0.72rem] font-medium text-foreground/80 transition-colors group-hover:border-accent/20"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
