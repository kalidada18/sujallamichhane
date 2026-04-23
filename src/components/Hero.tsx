import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import profilePhoto from "@/assets/sujal-wordcamp.jpg";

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
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-center">
          {/* Left: Text content */}
          <div className="space-y-10">
            {/* Role badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase border border-accent/20 text-accent" style={{ background: 'hsl(var(--accent) / 0.06)' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Cybersecurity Professional
              </span>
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
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed"
            >
              Certified Ethical Hacker & Penetration Tester · SOC Analyst · Helping Businesses Identify and Remediate Security Vulnerabilities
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
                { value: "SOC", label: "Operations Analyst" },
                { value: "8+", label: "Certifications" },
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

          {/* Right: Profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-3xl border border-accent/10" />
              <div className="absolute -inset-8 rounded-3xl border border-accent/5" />
              
              <div 
                className="relative w-[280px] xl:w-[320px] aspect-[3/4] rounded-2xl overflow-hidden border border-foreground/[0.08]"
                style={{
                  boxShadow: '0 24px 64px hsl(var(--foreground) / 0.1), 0 8px 24px hsl(var(--foreground) / 0.05)',
                }}
              >
                <img 
                  src={profilePhoto} 
                  alt="Sujal Lamichhane" 
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
                {/* Bottom gradient overlay */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/70 to-transparent" />
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-4 -left-4 glass-tag shadow-lg"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                🛡️ CEH Certified
              </motion.div>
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
