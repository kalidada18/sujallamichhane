import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CaseSheet, ExhibitHeading } from "@/components/dossier";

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
  const reduce = useReducedMotion();

  return (
    <section aria-label="Academic records">
      <ExhibitHeading
        tab="Exhibit F — Academic Records"
        evidenceId="EX-EDUCATION-01"
        title="transcripts on file."
        italicWord="transcripts"
        note="attached academic records"
      />
      <p className="-mt-6 mb-10 max-w-xl text-base leading-relaxed text-muted-foreground">
        The academic path behind the security work, from school through a
        cybersecurity-focused Computer Science degree.
      </p>

      <div className="space-y-6">
        {education.map((edu, index) => (
          <motion.div
            key={edu.school}
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: reduce ? 0 : index * 0.1 }}
          >
            <CaseSheet hover className="p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <span className="evidence-id">EX-TRANS-0{index + 1}</span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-evidence">
                  {edu.status}
                </span>
              </div>

              <p className="mt-4 font-mono text-xs uppercase tracking-[0.24em] text-foreground">
                {edu.period}
              </p>

              {edu.schoolUrl ? (
                <a
                  href={edu.schoolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex items-center gap-2 font-display text-xl sm:text-2xl font-medium lowercase tracking-tight text-foreground transition-colors hover:text-accent"
                >
                  {edu.school}
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 opacity-40 transition-opacity group-hover:opacity-100"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-medium lowercase tracking-tight text-foreground">
                  {edu.school}
                </h3>
              )}

              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground max-w-2xl">
                {edu.degree}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  {edu.location}
                </span>
              </div>

              <div className="file-rule mt-5 mb-4" aria-hidden="true" />
              <div className="flex flex-wrap gap-2">
                {edu.highlights.map((h) => (
                  <span
                    key={h}
                    className="border border-border bg-background px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-foreground"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </CaseSheet>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
