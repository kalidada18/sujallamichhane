import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";


export const Hero = () => {
  const scrollToWork = () => {
    document.getElementById('my-work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="min-h-[100svh] relative flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden"
      aria-label="Hero section - Sujal Lamichhane, Cybersecurity Expert"
    >
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />

      {/* Accent gradient wash */}
      <div
        className="absolute top-0 right-0 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 80% 20%, hsl(var(--accent) / 0.06) 0%, transparent 60%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[250px] h-[250px] sm:w-[500px] sm:h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 20% 80%, hsl(var(--accent) / 0.04) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="space-y-8 sm:space-y-10 order-2 lg:order-1">
            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[3rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[6.5rem] xl:text-[7.5rem] font-bold text-foreground leading-[0.9] tracking-[-0.045em] lowercase font-display"
            >
              sujal
              <br />
              <span className="text-gradient">lamichhane</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
            >
              SOC Analyst | Certified Ethical Hacker | FortiSIEM · LogPoint · LogRhythm · Wazuh | Multi-SIEM Triage
            </motion.p>

            {/* Credential strip — editorial ticker */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="relative"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 rounded-2xl border border-foreground/10 bg-foreground/[0.02] backdrop-blur-sm overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-foreground/10">
                {[
                  { k: "role", value: "SOC Analyst", meta: "CryptoGen Nepal" },
                  { k: "cert", value: "CEH v13", meta: "EC-Council Certified" },
                  { k: "count", value: "8+", meta: "Industry Certifications" },
                ].map((stat) => (
                  <div key={stat.k} className="group relative px-5 py-5 sm:px-6 sm:py-6 transition-colors hover:bg-foreground/[0.03]">
                    <span className="absolute top-3 right-4 text-[0.55rem] tracking-[0.25em] uppercase font-mono text-muted-foreground/40">
                      /{stat.k}
                    </span>
                    <p className="text-[1.35rem] sm:text-[1.6rem] font-bold text-foreground font-display tracking-[-0.02em] leading-tight">
                      {stat.value}
                    </p>
                    <p className="text-[0.62rem] sm:text-[0.65rem] text-muted-foreground/80 mt-1.5 tracking-[0.15em] uppercase font-mono">
                      {stat.meta}
                    </p>
                    <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-accent transition-all duration-500 group-hover:w-full" />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center justify-center sm:justify-start gap-2.5 h-14 pl-8 pr-6 rounded-full text-sm font-semibold uppercase tracking-[0.18em] bg-foreground text-background transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_12px_40px_-8px_hsl(var(--foreground)/0.4)] hover:-translate-y-0.5 active:translate-y-0"
              >
                View Projects
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-background/15 transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center h-14 px-8 rounded-full text-sm font-semibold uppercase tracking-[0.18em] border border-foreground/15 text-foreground transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-foreground/40 hover:bg-foreground/[0.03]"
              >
                Get in Touch
              </Link>
            </motion.div>
          </div>

          {/* Right: Portrait card (video removed for perf — static, LCP-friendly) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center order-1 lg:order-2"
          >
            <div className="relative w-56 sm:w-72 lg:w-full lg:max-w-[26rem] aspect-square">
              {/* Soft accent halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2rem] blur-2xl opacity-60"
                style={{ background: 'radial-gradient(circle at 30% 30%, hsl(var(--accent) / 0.18), transparent 65%)' }}
              />
              {/* Portrait frame */}
              <div className="relative w-full h-full rounded-[1.75rem] overflow-hidden ring-1 ring-foreground/10 shadow-[0_30px_60px_-25px_hsl(var(--foreground)/0.35)] bg-foreground/[0.02]">
                <img
                  src="/sujal-profile.jpg"
                  alt="Sujal Lamichhane — Certified Ethical Hacker"
                  width={520}
                  height={520}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 rounded-[1.75rem] pointer-events-none ring-1 ring-inset ring-white/10" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToWork}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/60 hover:text-foreground transition-colors duration-300"
        aria-label="Scroll to work"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default Hero;
