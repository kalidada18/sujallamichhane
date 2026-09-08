import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Download, ArrowUpRight } from "lucide-react";
import { Stamp } from "@/components/dossier";

// Exhibit quick-links on the cover's excerpt strip — dossier codenames,
// real routes. Work / Field Notes / Inventory / Service Record / Contact.
const excerpts = [
  { label: "Work", to: "/projects" },
  { label: "Field Notes", to: "/about" },
  { label: "Inventory", to: "/skills" },
  { label: "Service Record", to: "/experience" },
  { label: "Contact", to: "/contact" },
];

// Cover metadata register — facts carried from the previous hero verbatim.
const register = [
  { k: "role", v: "SOC Analyst", m: "CryptoGen Nepal" },
  { k: "cert", v: "Certified Ethical Hacker", m: "EC-Council" },
  { k: "stack", v: "Multi-SIEM", m: "Forti · LogPoint · Wazuh" },
  { k: "based", v: "Nepal", m: "Remote · worldwide" },
];

export const Hero = () => {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-32 pb-16 sm:pt-36 lg:pt-40"
      aria-label="Case file cover — Sujal Lamichhane, Certified Ethical Hacker"
    >
      {/* Hole-punched margin strip riding the case-ground rule */}
      <div
        aria-hidden
        className="punch-strip pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-10 lg:w-16"
      />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Mono header line */}
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-14 flex flex-wrap items-center gap-x-2 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-muted-foreground"
        >
          Case file SL-2026 <span className="text-accent">/</span> Kathmandu,
          Nepal <span className="text-accent">/</span> Opened: 2026
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: stamped title block */}
          <div className="lg:col-span-7">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mb-6"
            >
              <Stamp tone="muted" tilt={-3}>
                <span className="text-xs">Subject</span>
              </Stamp>
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-extrabold uppercase leading-[0.88] tracking-[0.005em] text-[3.25rem] sm:text-[5rem] md:text-[6rem] lg:text-[6.5rem] text-foreground"
            >
              sujal
              <br />
              lamichhane<span className="text-accent">.</span>
            </motion.h1>

            {/* Five-second role declaration */}
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.5 }}
              className="mt-6 sm:mt-8 font-mono text-xs sm:text-[0.85rem] uppercase tracking-[0.26em] text-foreground"
            >
              SOC Analyst <span className="text-accent">·</span> CEH v13
              <span className="text-muted-foreground"> · CryptoGen Nepal</span>
            </motion.p>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.5 }}
              className="mt-6 max-w-xl text-sm sm:text-base text-muted-foreground leading-[1.7]"
            >
              A cybersecurity practitioner working across{" "}
              <span className="text-foreground">SOC operations</span>, threat
              triage, and detection engineering, with hands-on time in FortiSIEM,
              LogPoint, LogRhythm, and Wazuh.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-9 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <Link to="/resume" className="btn-stamp">
                <Download className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                Download Case File
              </Link>
              <Link to="/contact" className="btn-queued">
                Open Channel
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          {/* Right: ID photo taped into the file */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex lg:justify-end"
          >
            <figure data-bug-target className="relative w-56 sm:w-72 lg:w-full lg:max-w-[21rem]">
              <div className="archive-image corner-clip">
                <img
                  src="/sujal-uploads/sujallamichhane-ai.jpeg"
                  alt="Sujal Lamichhane"
                  width={512}
                  height={512}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="block aspect-square w-full object-cover"
                />
              </div>
              <span
                aria-hidden
                className="tape -top-2.5 left-6 -rotate-3"
              />
              <span
                aria-hidden
                className="tape -bottom-2.5 right-6 rotate-2"
              />
              <div
                className="absolute -bottom-6 -left-2 sm:-left-4 z-10 animate-stamp-slam"
                style={{ transformOrigin: "center" }}
              >
                <Stamp tone="accent" tilt={-6}>
                  <span className="text-lg sm:text-xl">Open Case</span>
                </Stamp>
              </div>
            </figure>
          </motion.div>
        </div>

        {/* Excerpt strip — exhibit tabs as quick links */}
        <motion.nav
          aria-label="Exhibit quick links"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="mt-16 sm:mt-20 pt-5 file-rule flex flex-wrap items-center gap-x-2 gap-y-3"
        >
          <span className="evidence-id mr-2">EX-00-COVER</span>
          {excerpts.map((e, i) => (
            <span key={e.to} className="flex items-center gap-x-2">
              {i > 0 && <span className="text-accent font-mono text-[0.62rem]" aria-hidden>/</span>}
              <Link
                to={e.to}
                className="min-h-[44px] inline-flex items-center px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.2em] border border-border text-muted-foreground hover:border-accent hover:text-accent transition-colors"
              >
                {e.label}
              </Link>
            </span>
          ))}
        </motion.nav>

        {/* Cover metadata register */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-8 pt-5 file-rule grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6"
        >
          {register.map((s) => (
            <div key={s.k} className="min-w-0">
              <p className="mb-1.5 font-mono text-[0.58rem] uppercase tracking-[0.28em] text-muted-foreground">
                {s.k} <span className="text-accent">:</span>
              </p>
              <p className="text-[0.85rem] sm:text-[0.92rem] font-display font-medium text-foreground tracking-tight truncate">
                {s.v}
              </p>
              <p className="text-[0.68rem] font-mono text-muted-foreground/90 mt-0.5 truncate">
                {s.m}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
