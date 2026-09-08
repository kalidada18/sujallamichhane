import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SEOHead } from "@/components/SEOHead";
import { CaseSheet, Stamp } from "@/components/dossier";

// Real internal links double as SEO crawl paths back to the key indexable
// pages, so the 404 funnels link equity instead of dead-ending.
const RECOVERY = [
  { to: "/", k: "home", label: "Portfolio", desc: "back to the index" },
  { to: "/projects", k: "work", label: "Selected work", desc: "SOC & SIEM projects" },
  { to: "/skills", k: "stack", label: "Skills & tooling", desc: "detection stacks" },
  { to: "/contact", k: "reach", label: "Get in touch", desc: "open a channel" },
];

const NotFound = () => {
  const location = useLocation();
  const reduce = useReducedMotion();
  const path = location.pathname;

  useEffect(() => {
    console.warn(`[404] unresolved route requested: ${path}`);
  }, [path]);

  return (
    <div className="min-h-[100dvh] case-ground text-foreground relative overflow-hidden">
      <SEOHead
        title="404 - Page Not Found | Sujal Lamichhane"
        description="This path could not be resolved. Return to the portfolio of Sujal Lamichhane, SOC Analyst and Certified Ethical Hacker."
        canonicalPath="/404"
        noindex
      />

      <Navigation />

      <main className="relative z-10 min-h-[100dvh] flex items-center px-4 sm:px-6 lg:px-10 pt-28 pb-20">
        <div className="max-w-6xl mx-auto w-full">
          <CaseSheet className="p-8 sm:p-12 md:p-16 relative">
            {/* Masking-tape corner on the misfiled sheet */}
            <span
              aria-hidden
              className="tape -top-2 left-8 rotate-[-4deg]"
            />
            <span
              aria-hidden
              className="tape -top-2 right-10 rotate-[3deg]"
            />

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
              <div className="min-w-0">
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.5 }}
                  className="text-[0.7rem] font-mono uppercase tracking-[0.32em] text-muted-foreground mb-6 sm:mb-8"
                >
                  error 404 <span className="text-accent">/</span> EX-404-MISFILED
                </motion.p>

                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display font-semibold lowercase leading-[0.9] tracking-[-0.045em] text-[3.25rem] sm:text-[5rem] md:text-[6rem] text-foreground"
                >
                  document not
                  <br />
                  <span className="font-serif italic font-normal tracking-[-0.03em]">
                    found<span className="text-accent">.</span>
                  </span>
                </motion.h1>

                {/* Redaction gag — decorative bars, no hidden content */}
                <motion.div
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                  aria-hidden
                  className="mt-6 flex items-center gap-2"
                >
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
                    subject:
                  </span>
                  <span className="redact inline-block h-4 w-28 select-none">&nbsp;</span>
                  <span className="redact inline-block h-4 w-16 select-none">&nbsp;</span>
                  <span className="redact inline-block h-4 w-36 select-none">&nbsp;</span>
                </motion.div>

                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="mt-8 sm:mt-10 max-w-xl text-base sm:text-[1.05rem] text-muted-foreground leading-[1.65]"
                >
                  Misfiled or classified. The route{" "}
                  <span className="font-mono text-foreground break-all">{path}</span>{" "}
                  does not resolve in case file SL-2026. Pick a known-good page below.
                </motion.p>
              </div>

              <div className="shrink-0 self-center md:self-start pt-2">
                <Stamp tone="accent" tilt={-7}>
                  <span className="text-xl sm:text-2xl">Misfiled</span>
                </Stamp>
              </div>
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <Link to="/" className="btn-stamp">
                Back home
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link to="/contact" className="btn-queued">
                Get in touch
              </Link>
            </motion.div>
          </CaseSheet>

          {/* Recovery endpoints — hairline editorial rule, real internal links */}
          <motion.nav
            aria-label="Recovery links"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-20 sm:mt-24 pt-6 border-t border-border grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8"
          >
            {RECOVERY.map((r) => (
              <Link key={r.to} to={r.to} className="group min-w-0">
                <p className="text-[0.56rem] sm:text-[0.58rem] font-mono uppercase tracking-[0.26em] text-muted-foreground mb-2">
                  <span className="text-accent">/</span>{r.k}
                </p>
                <p className="text-[0.95rem] sm:text-[1rem] font-display font-medium text-foreground tracking-tight truncate transition-colors group-hover:text-accent">
                  {r.label}
                </p>
                <p className="text-[0.7rem] sm:text-[0.72rem] text-muted-foreground mt-1 truncate">
                  {r.desc}
                </p>
              </Link>
            ))}
          </motion.nav>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
