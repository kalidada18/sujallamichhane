import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = () => {
  const scrollToWork = () => {
    document.getElementById('my-work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="min-h-[90svh] relative flex items-center justify-center px-4 sm:px-6 pt-24 pb-16"
      aria-label="Hero section - Sujal Lamichhane, Cybersecurity Expert"
    >
      <div className="max-w-3xl mx-auto relative z-10 text-center">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm text-muted-foreground">
            <span className="flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-full w-full" style={{ backgroundColor: 'hsl(var(--success))' }}></span>
            </span>
            <span>Available for work</span>
          </div>
        </motion.div>

        {/* Main Heading - Large bold name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold tracking-tight mb-10"
        >
          <motion.span
            className="block text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] leading-[0.95] text-gradient-animated"
            initial={{ opacity: 0, letterSpacing: "0.15em" }}
            animate={{ opacity: 1, letterSpacing: "-0.02em" }}
            transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            Sujal
          </motion.span>
          <motion.span
            className="block text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] leading-[0.95] text-gradient-animated"
            initial={{ opacity: 0, letterSpacing: "0.15em" }}
            animate={{ opacity: 1, letterSpacing: "-0.02em" }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            Lamichhane
          </motion.span>
        </motion.h1>

        {/* Description with bold highlights */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          <a 
            href="https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU=" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="font-semibold text-foreground hover:text-accent transition-colors"
          >
            Certified Ethical Hacker
          </a>
          {" "}focused on{" "}
          <span className="font-semibold text-foreground">how systems are secured,</span>
          {" "}using offensive and defensive security to make{" "}
          <span className="font-semibold text-foreground">digital infrastructure resilient.</span>
          {" "}Currently building expertise in{" "}
          <span className="font-semibold text-foreground">SOC operations and threat detection.</span>
        </motion.p>

        {/* Two CTA Buttons side by side */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.4 }}
          className="flex items-center justify-center gap-3 sm:gap-4"
        >
          <Link
            to="/about"
            className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-3.5 rounded-full bg-foreground text-background font-medium text-sm sm:text-base transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
          >
            More about me
          </Link>
          <button
            onClick={scrollToWork}
            className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-3.5 rounded-full border border-border text-foreground font-medium text-sm sm:text-base transition-all duration-200 hover:bg-foreground hover:text-background hover:-translate-y-0.5"
          >
            View work
          </button>
        </motion.div>

        {/* Subtle separator line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 sm:mt-20 h-px w-full max-w-sm mx-auto"
          style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--border)), transparent)' }}
        />
      </div>
    </section>
  );
};

export default Hero;
