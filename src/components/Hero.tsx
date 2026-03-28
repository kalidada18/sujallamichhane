import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Shield, ChevronDown } from "lucide-react";
import profileImage from "@/assets/sujal-profile.webp";

export const Hero = () => {
  const scrollToWork = () => {
    document.getElementById('my-work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="min-h-[100svh] relative flex flex-col justify-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden"
      aria-label="Hero section - Sujal Lamichhane, Cybersecurity Expert"
    >
      {/* Subtle grid background */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(90deg, hsl(var(--foreground)) 0px, hsl(var(--foreground)) 1px, transparent 1px, transparent 80px),
            repeating-linear-gradient(0deg, hsl(var(--foreground)) 0px, hsl(var(--foreground)) 1px, transparent 1px, transparent 80px)
          `,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-center">
          {/* Left: Text content */}
          <div className="space-y-8">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/20 text-xs font-medium tracking-wide uppercase" style={{
                background: 'hsl(var(--accent) / 0.08)',
                color: 'hsl(var(--accent))',
              }}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                Available for opportunities
              </div>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-[3rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[6.5rem] xl:text-[7.5rem] font-black text-foreground leading-[0.9] tracking-tighter lowercase font-display"
            >
              sujal
              <br />
              <span className="text-accent">lamichhane</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed"
            >
              Certified Ethical Hacker & Penetration Tester · SOC Analyst · Helping Businesses Identify and Remediate Security Vulnerabilities
            </motion.p>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="flex flex-wrap gap-8 sm:gap-12"
            >
              {[
                { value: "3+", label: "Years Experience" },
                { value: "CEH", label: "EC-Council Certified" },
                { value: "SOC", label: "Operations Analyst" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl sm:text-3xl font-black text-foreground font-display">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.4 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 h-12 px-8 rounded-full text-sm font-semibold uppercase tracking-widest bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-200"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 h-12 px-8 rounded-full text-sm font-semibold uppercase tracking-widest border border-foreground/15 text-foreground hover:bg-foreground/5 transition-all duration-200"
              >
                Get in Touch
              </Link>
            </motion.div>
          </div>

          {/* Right: Profile card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <div className="relative w-[320px] xl:w-[360px]">
              {/* Glow behind card */}
              <div className="absolute -inset-8 rounded-3xl bg-accent/10 blur-3xl pointer-events-none" />
              
              <div className="relative rounded-3xl overflow-hidden border border-foreground/[0.06]" style={{
                background: 'hsl(var(--card) / 0.4)',
                backdropFilter: 'blur(40px) saturate(1.6)',
                WebkitBackdropFilter: 'blur(40px) saturate(1.6)',
                boxShadow: '0 8px 60px hsl(var(--foreground) / 0.04), inset 0 1px 0 hsl(var(--foreground) / 0.06)',
              }}>
                {/* Profile image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={profileImage} 
                    alt="Sujal Lamichhane" 
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
                
                {/* Card info */}
                <div className="p-6 space-y-4">
                  <div>
                    <h2 className="text-lg font-bold text-foreground font-display">Sujal Lamichhane</h2>
                    <p className="text-sm text-muted-foreground">CEH · Penetration Tester · SOC Analyst</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {["Offensive Security", "Blue Team", "SIEM", "Threat Intel"].map((tag) => (
                      <span key={tag} className="glass-tag text-[11px]">{tag}</span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-foreground/[0.06]">
                    <Shield className="h-4 w-4 text-accent" />
                    <span className="text-xs text-muted-foreground">CryptoGen Nepal · Security Operations</span>
                  </div>
                </div>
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
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Scroll to work"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-6 w-6" />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default Hero;