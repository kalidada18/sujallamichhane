import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";

export const Hero = () => {
  const scrollToWork = () => {
    document.getElementById("my-work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="min-h-[100svh] relative flex flex-col justify-center px-4 sm:px-6 lg:px-10 pt-28 sm:pt-32 pb-20 overflow-hidden"
      aria-label="Sujal Lamichhane — Certified Ethical Hacker"
    >
      {/* Editorial dot grid — very quiet */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "34px 34px",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        {/* Top meta strip */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-14 sm:mb-20 text-[0.68rem] font-mono uppercase tracking-[0.28em] text-muted-foreground/70"
        >
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            available · q3 2026
          </span>
          <span className="hidden sm:inline">kathmandu · nepal</span>
          <span>portfolio / <span className="text-foreground/80">01</span></span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 items-center">
          {/* Left: editorial title block */}
          <div className="lg:col-span-8 order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="text-[0.7rem] font-mono uppercase tracking-[0.32em] text-muted-foreground mb-6 sm:mb-8"
            >
              — soc analyst · ceh
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-semibold lowercase leading-[0.9] tracking-[-0.045em] text-[3.25rem] sm:text-[5rem] md:text-[6.25rem] lg:text-[7.25rem] text-foreground"
            >
              sujal
              <br />
              <span className="font-serif italic font-normal text-foreground/90 tracking-[-0.03em]">
                lamichhane<span className="text-accent">.</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-8 sm:mt-10 max-w-xl text-base sm:text-[1.05rem] text-muted-foreground leading-[1.65]"
            >
              A cybersecurity practitioner working across{" "}
              <span className="text-foreground">SOC operations</span>, threat
              triage, and detection engineering — with hands-on time in
              FortiSIEM, LogPoint, LogRhythm, and Wazuh.
            </motion.p>

            {/* CTAs — restrained */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center justify-between gap-6 h-14 pl-7 pr-3 rounded-full bg-foreground text-background text-[0.72rem] font-medium uppercase tracking-[0.24em] transition-all duration-500 hover:pl-8"
              >
                <span>Selected work</span>
                <span className="flex items-center justify-center h-11 w-11 rounded-full bg-background/10 transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center h-14 px-8 rounded-full border border-foreground/15 text-foreground text-[0.72rem] font-medium uppercase tracking-[0.24em] transition-all duration-500 hover:border-foreground/40 hover:bg-foreground/[0.03]"
              >
                Get in touch
              </Link>
            </motion.div>
          </div>

          {/* Right: portrait — editorial framed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 order-1 lg:order-2 flex lg:justify-end"
          >
            <figure className="relative w-48 sm:w-60 lg:w-full lg:max-w-[19rem]">
              {/* Index tag */}
              <figcaption className="absolute -top-5 -left-1 sm:-left-3 text-[0.62rem] font-mono uppercase tracking-[0.3em] text-muted-foreground/70">
                fig. i / portrait
              </figcaption>
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm ring-1 ring-foreground/10 bg-foreground/[0.02]">
                <img
                  src="/sujal-profile.jpg"
                  alt="Sujal Lamichhane"
                  width={480}
                  height={600}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover grayscale-[15%] contrast-[1.02]"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/5 pointer-events-none" />
              </div>
              {/* Footer index */}
              <div className="mt-3 flex items-center justify-between text-[0.62rem] font-mono uppercase tracking-[0.28em] text-muted-foreground/70">
                <span>ceh v13</span>
                <span>— 2026</span>
              </div>
            </figure>
          </motion.div>
        </div>

        {/* Bottom editorial rule + credentials — hairline, no boxed grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-20 sm:mt-28 pt-6 border-t border-foreground/10 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8"
        >
          {[
            { k: "role", v: "SOC Analyst", m: "CryptoGen Nepal" },
            { k: "cert", v: "CEH v13", m: "EC-Council" },
            { k: "stack", v: "Multi-SIEM", m: "Forti · LogPoint · Wazuh" },
            { k: "based", v: "Nepal", m: "Remote — worldwide" },
          ].map((s) => (
            <div key={s.k} className="min-w-0">
              <p className="text-[0.58rem] font-mono uppercase tracking-[0.28em] text-muted-foreground/60 mb-2">
                /{s.k}
              </p>
              <p className="text-[0.95rem] sm:text-[1rem] font-display font-medium text-foreground tracking-tight truncate">
                {s.v}
              </p>
              <p className="text-[0.72rem] text-muted-foreground/80 mt-1 truncate">
                {s.m}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={scrollToWork}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground/60 hover:text-foreground transition-colors"
        aria-label="Scroll to work"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default Hero;
