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
  const [featuredEducation, ...earlierEducation] = education;

  return (
    <section className="py-4 sm:py-8" aria-label="Academic background">
      <div className="mx-auto mb-10 grid max-w-6xl grid-cols-1 items-end gap-5 border-b border-foreground/10 px-4 pb-8 sm:mb-12 sm:grid-cols-[1.05fr_0.95fr] sm:gap-10">
        <h1
          id="education-heading"
          className="font-display text-5xl font-semibold lowercase leading-[0.92] tracking-[-0.04em] text-foreground sm:text-6xl md:text-7xl"
        >
          education<span className="text-accent">.</span>
        </h1>
        <p className="max-w-[38rem] text-base leading-relaxed text-muted-foreground sm:text-lg">
          The academic path behind the security work, from school through a cybersecurity-focused Computer Science degree.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="group border-y border-foreground/15 py-7 sm:py-9"
        >
          <div className="grid gap-6 sm:gap-8 md:grid-cols-[0.34fr_1fr] md:gap-10">
            <div className="flex flex-wrap items-center justify-between gap-4 md:flex-col md:items-start md:justify-start md:border-r md:border-foreground/10 md:pr-8">
              <p className="font-mono text-sm tabular-nums tracking-[0.12em] text-muted-foreground sm:text-base">
                <span className="text-accent">/</span> {featuredEducation.period}
              </p>
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.6rem] font-mono uppercase tracking-[0.18em]"
                style={{
                  background: "hsl(var(--success) / 0.08)",
                  borderColor: "hsl(var(--success) / 0.25)",
                  color: "hsl(var(--success))",
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                {featuredEducation.status}
              </span>
            </div>

            <div className="min-w-0">
              {featuredEducation.schoolUrl ? (
                <a
                  href={featuredEducation.schoolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex max-w-full items-center gap-2 font-display text-2xl font-medium leading-tight tracking-[-0.035em] text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:text-3xl md:text-4xl"
                >
                  <span>{featuredEducation.school}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 sm:h-5 sm:w-5" aria-hidden="true" />
                </a>
              ) : (
                <h2 className="font-display text-2xl font-medium leading-tight tracking-[-0.035em] text-foreground sm:text-3xl md:text-4xl">
                  {featuredEducation.school}
                </h2>
              )}

              <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {featuredEducation.degree}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
                <span>{featuredEducation.location}</span>
              </div>

              <ul
                aria-label={`${featuredEducation.school} study areas`}
                className="mt-6 flex flex-wrap gap-2"
              >
                {featuredEducation.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="border border-foreground/10 bg-foreground/[0.025] px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors duration-200 group-hover:border-accent/25 sm:text-[0.82rem]"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>

        <div className="mt-10 sm:mt-12">
          <h2 className="mb-2 font-display text-xl font-medium lowercase tracking-[-0.025em] text-foreground sm:text-2xl">
            earlier studies<span className="text-accent">.</span>
          </h2>
          <p className="mb-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mb-7">
            The foundations that led to a focus in cybersecurity and networking.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {earlierEducation.map((edu) => (
              <article key={edu.school} className="border-t border-foreground/10 py-6 sm:py-7">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs tabular-nums tracking-[0.12em] text-muted-foreground">
                    <span className="text-accent">/</span> {edu.period}
                  </p>
                  <span
                    className="inline-flex items-center gap-1.5 text-[0.58rem] font-mono uppercase tracking-[0.16em]"
                    style={{ color: "hsl(var(--success))" }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                    {edu.status}
                  </span>
                </div>

                <h3 className="font-display text-xl font-medium leading-tight tracking-[-0.03em] text-foreground sm:text-2xl">
                  {edu.school}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">{edu.degree}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} aria-hidden="true" />
                  {edu.location}
                </p>

                <ul aria-label={`${edu.school} study areas`} className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {edu.highlights.map((highlight) => (
                    <li key={highlight} className="text-xs text-foreground/75 sm:text-[0.8rem]">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
