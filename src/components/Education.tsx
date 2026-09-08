import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { ExhibitHeading, Stamp } from "@/components/dossier";

/**
 * THE REGISTRAR'S FOLIO — /education is not a list of records, it IS
 * the records: one continuous course-ruled transcript sheet whose three
 * entries are pages of the same document. The data is uneven on purpose:
 * Lyceum is loud (13 years -> stencil numeral + measured year-rule band),
 * Orchid is quiet (2 years, no numeral), Forbes is the premium leaf (the
 * only guilloché frame, the only apostille with an issuing-authority link).
 * Three hand-written blocks, no card loop.
 */

type EduKind = "school" | "plus2" | "degree";
const education: {
  id: string;
  kind: EduKind;
  regNo: string;
  school: string;
  schoolUrl?: string;
  degree: string;
  start: number;
  end: number;
  location: string;
  highlights: string[];
}[] = [
  {
    id: "EX-EDU-A",
    kind: "school",
    regNo: "REG. 2007/1",
    school: "Lyceum International Model School",
    degree: "High School",
    start: 2007,
    end: 2020,
    location: "Ratnanagar",
    highlights: ["Science Stream", "Mathematics", "Computer Studies"],
  },
  {
    id: "EX-EDU-B",
    kind: "plus2",
    regNo: "REG. 2020/2",
    school: "Orchid Science College",
    degree: "Computer Science (+2)",
    start: 2020,
    end: 2022,
    location: "Bharatpur",
    highlights: ["Programming", "Database Management", "Web Development"],
  },
  {
    id: "EX-EDU-C",
    kind: "degree",
    regNo: "REG. 2023/3",
    school: "Forbes College",
    schoolUrl: "https://forbescollege.edu.np/",
    degree: "Bachelor's Degree in Computer Science (Cyber Security & Networking)",
    start: 2023,
    end: 2026,
    location: "Bharatpur",
    highlights: ["Cybersecurity Focus", "Digital Forensics", "Network Security"],
  },
];

// chronological — the folio reads oldest leaf first
const [lyceum, orchid, forbes] = education;
const span = (e: (typeof education)[number]) => e.end - e.start;
const period = (e: (typeof education)[number]) => `${e.start}–${e.end}`;

/** Registrar stamp that lands (slams) once its entry scrolls into view. */
function LandedStamp({
  reduce,
  tone,
  children,
}: {
  reduce: boolean;
  tone: "evidence" | "muted";
  children: ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <span ref={ref} className={reduce ? undefined : inView ? "animate-stamp-slam" : "opacity-0"}>
      <Stamp tone={tone} tilt={-4}>
        {children}
      </Stamp>
    </span>
  );
}

function RegLines({ entry }: { entry: (typeof education)[number] }) {
  return (
    <ul className="mt-3" role="list">
      {entry.highlights.map((h) => (
        <li className="reg-line" key={h}>
          <span>{h}</span>
          <span className="dot-leader" aria-hidden="true" />
          <span className="reg-yr">
            <time dateTime={String(entry.start)}>{entry.start}</time>–<time dateTime={String(entry.end)}>{entry.end}</time>
          </span>
        </li>
      ))}
    </ul>
  );
}

const feed = (reduce: boolean, delay: number) =>
  reduce
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.5, delay },
      };

export const Education = () => {
  const reduce = !!useReducedMotion();

  return (
    <section aria-label="Academic records">
      <ExhibitHeading
        tab="Exhibit F — Academic Records"
        evidenceId="EX-EDUCATION-01"
        title="transcripts on file."
        italicWord="transcripts"
        note="attached academic records"
      />

      <article className="folio-sheet">
        <header className="folio-mast">
          <span>office of the registrar — academic record</span>
          <span>
            file edu·2007–2026 · {education.length} records
          </span>
        </header>
        <div className="file-rule-double" aria-hidden="true" />

        {/* 1 · LYCEUM — thirteen years, the loud leaf */}
        <motion.section className="entry" data-kind="school" {...feed(reduce, 0)}>
          <span className="wm-numeral" aria-hidden="true">
            {span(lyceum)}
          </span>
          <div className="entry-head">
            <span className="reg-no">{lyceum.regNo}</span>
            <span className="flex items-center gap-3">
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted-foreground sm:hidden">
                {span(lyceum)} yrs
              </span>
              <LandedStamp reduce={reduce} tone="evidence">
                <span className="text-[0.7rem]">Completed · registrar</span>
              </LandedStamp>
            </span>
          </div>
          <h3 className="serif-title">{lyceum.school}</h3>
          <p className="entry-aside">
            {span(lyceum)} years on one record — school through +2 science stream · {lyceum.location}
          </p>
          <div className="year-rules" aria-hidden="true">
            <span className="yr">{lyceum.start}</span>
            <span className="yr yr--end">{lyceum.end}</span>
          </div>
          <RegLines entry={lyceum} />
        </motion.section>

        <div className="cut-rule" aria-hidden="true" />

        {/* 2 · ORCHID — two years, deliberately quiet */}
        <motion.section className="entry" data-kind="plus2" {...feed(reduce, 0.08)}>
          <div className="entry-head">
            <span className="reg-no">{orchid.regNo}</span>
            <LandedStamp reduce={reduce} tone="muted">
              <span className="text-[0.7rem]">Completed · registrar</span>
            </LandedStamp>
          </div>
          <h3 className="serif-title">{orchid.school}</h3>
          <p className="entry-aside">
            SEE / +2 system — +2 {orchid.degree} · {orchid.location}
          </p>
          <RegLines entry={orchid} />
        </motion.section>

        <div className="cut-rule" aria-hidden="true" />

        {/* 3 · FORBES — the premium leaf: guilloché frame + apostille */}
        <motion.section className="entry" data-kind="degree" {...feed(reduce, 0.16)}>
          <div className="guilloche-frame">
            <span className="corner-tick" aria-hidden="true" />
            <span className="corner-tick" aria-hidden="true" />
            <span className="corner-tick" aria-hidden="true" />
            <span className="corner-tick" aria-hidden="true" />
            <span className="ribbon-marker" aria-hidden="true" />
            <span className="seal-ghost" aria-hidden="true" />

            <div className="entry-head">
              <span className="reg-no">{forbes.regNo}</span>
              <LandedStamp reduce={reduce} tone="evidence">
                <span className="text-[0.7rem]">Completed · registrar</span>
              </LandedStamp>
            </div>
            <p className="diploma-kicker">bachelor's degree</p>
            <h3 className="diploma-degree">Computer Science</h3>
            <p className="diploma-conc">Cyber Security &amp; Networking</p>
            <h4 className="serif-title">Forbes College — {forbes.location}</h4>
            <p className="mt-4 font-mono text-[0.56rem] uppercase tracking-[0.22em] text-muted-foreground">
              core modules
            </p>
            <RegLines entry={forbes} />

            <div className="apostille">
              <span className="stamp-mount">
                <LandedStamp reduce={reduce} tone="evidence">
                  <span className="text-[0.62rem]">Registrar ended</span>
                </LandedStamp>
              </span>
              <p>ISSUING AUTHORITY: Forbes College, {forbes.location}</p>
              <p>PERIOD ON FILE: {period(forbes)}</p>
              <p>
                AUTHORITY RECORD:{" "}
                <a
                  href={forbes.schoolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Verify degree against issuing authority Forbes College"
                >
                  verify against issuing authority
                  <ExternalLink className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </motion.section>

        <footer className="folio-memo">
          Endorsement: all {education.length} records completed. Gap on file: {orchid.end}–
          {forbes.start}. Verification hierarchy: the degree carries an issuing-authority link;
          school and +2 entries are on file with no public online registry — stated, not missing.
        </footer>
      </article>
    </section>
  );
};
