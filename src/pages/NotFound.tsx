import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SEOHead } from "@/components/SEOHead";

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
    <div className="min-h-[100dvh] bg-background text-foreground relative overflow-hidden">
      <SEOHead
        title="404 - Page Not Found | Sujal Lamichhane"
        description="This path could not be resolved. Return to the portfolio of Sujal Lamichhane, SOC Analyst and Certified Ethical Hacker."
        canonicalPath="/404"
        noindex
      />

      {/* Editorial dot grid - matches the Hero language */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "34px 34px",
        }}
      />
      {/* Soft accent halo bleeding from the top */}
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full pointer-events-none opacity-60 blur-[120px]"
        style={{ background: "radial-gradient(circle, hsl(var(--accent) / 0.16), transparent 70%)" }}
      />

      <Navigation />

      <main className="relative z-10 min-h-[100dvh] flex items-center px-4 sm:px-6 lg:px-10 pt-28 pb-20">
        <div className="max-w-6xl mx-auto w-full">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-[0.7rem] font-mono uppercase tracking-[0.32em] text-muted-foreground mb-6 sm:mb-8"
          >
            error 404
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-semibold lowercase leading-[0.9] tracking-[-0.045em] text-[3.25rem] sm:text-[5rem] md:text-[6.25rem] lg:text-[7.25rem] text-foreground"
          >
            page not
            <br />
            <span className="font-serif italic font-normal text-foreground/90 tracking-[-0.03em]">
              found<span className="text-accent">.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-8 sm:mt-10 max-w-xl text-base sm:text-[1.05rem] text-muted-foreground leading-[1.65]"
          >
            The route{" "}
            <span className="font-mono text-foreground break-all">{path}</span>{" "}
            does not resolve on this host. Pick a known-good page below.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <Link
              to="/"
              className="group inline-flex items-center justify-between gap-6 h-14 pl-7 pr-3 rounded-full bg-accent text-accent-foreground text-[0.72rem] font-medium uppercase tracking-[0.24em] transition-all duration-500 hover:pl-8"
            >
              <span>Back home</span>
              <span className="flex items-center justify-center h-11 w-11 rounded-full bg-white/15 transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center h-14 px-8 rounded-full border border-foreground/15 text-foreground text-[0.72rem] font-medium uppercase tracking-[0.24em] transition-all duration-500 hover:border-accent hover:text-accent"
            >
              Get in touch
            </Link>
          </motion.div>

          {/* Recovery endpoints - hairline editorial rule, real internal links */}
          <motion.nav
            aria-label="Recovery links"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-20 sm:mt-28 pt-6 border-t border-foreground/10 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8"
          >
            {RECOVERY.map((r) => (
              <Link key={r.to} to={r.to} className="group min-w-0">
                <p className="text-[0.56rem] sm:text-[0.58rem] font-mono uppercase tracking-[0.26em] text-muted-foreground/60 mb-2">
                  <span className="text-accent">/</span>{r.k}
                </p>
                <p className="text-[0.95rem] sm:text-[1rem] font-display font-medium text-foreground tracking-tight truncate transition-colors group-hover:text-accent">
                  {r.label}
                </p>
                <p className="text-[0.7rem] sm:text-[0.72rem] text-muted-foreground/80 mt-1 truncate">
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
