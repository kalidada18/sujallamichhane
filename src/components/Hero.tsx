import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";


export const Hero = () => {
  const scrollToWork = () => {
    document.getElementById('my-work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="min-h-[100svh] relative flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-20 overflow-hidden"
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
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 80% 20%, hsl(var(--accent) / 0.06) 0%, transparent 60%)',
        }}
      />
      <div 
        className="absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 20% 80%, hsl(var(--accent) / 0.04) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="grid grid-cols-1 gap-12 items-center">
          {/* Left: Text content */}
          <div className="space-y-10">
            {/* Eyebrow status */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] text-muted-foreground font-medium"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent/60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for security engagements
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[3rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[6.5rem] xl:text-[7.5rem] font-black text-foreground leading-[0.88] tracking-[-0.04em] lowercase font-display"
            >
              sujal
              <br />
              <span className="text-gradient-animated">lamichhane</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
            >
              Certified Ethical Hacker and SOC Analyst building resilient defenses through penetration testing, threat detection, and incident response.
            </motion.p>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap gap-8 sm:gap-12"
            >
              {[
                { value: "CEH", label: "EC-Council Certified" },
                { value: "SOC", label: "Active Analyst Role" },
                { value: "8+", label: "Industry Certifications" },
              ].map((stat, i) => (
                <div key={stat.label} className="relative group">
                  <p className="text-2xl sm:text-3xl font-black text-foreground font-display tracking-tight">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 tracking-wide">{stat.label}</p>
                  <div className="absolute -bottom-2 left-0 w-0 h-0.5 bg-accent/40 group-hover:w-full transition-all duration-500" />
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2.5 h-13 px-8 rounded-full text-sm font-semibold uppercase tracking-[0.15em] bg-accent text-accent-foreground transition-all duration-300 hover:shadow-[0_8px_30px_hsl(var(--accent)/0.35)] hover:-translate-y-0.5 active:translate-y-0"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 h-13 px-8 rounded-full text-sm font-semibold uppercase tracking-[0.15em] border border-foreground/15 text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
              >
                Get in Touch
              </Link>
            </motion.div>
          </div>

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
