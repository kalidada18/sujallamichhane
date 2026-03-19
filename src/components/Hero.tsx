import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const Hero = () => {
  const scrollToWork = () => {
    document.getElementById('my-work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="min-h-[95svh] relative flex items-center justify-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden"
      aria-label="Hero section - Sujal Lamichhane, Cybersecurity Expert"
    >
      {/* Subtle vertical lines background */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, hsl(var(--foreground)) 0px, hsl(var(--foreground)) 1px, transparent 1px, transparent 60px)`,
          backgroundSize: '60px 100%'
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10 text-center w-full">
        {/* Glass container for hero content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-section py-12 sm:py-16 md:py-20 px-6 sm:px-10 md:px-16"
        >
          {/* Massive bold lowercase name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-[3.5rem] sm:text-[5.5rem] md:text-[7rem] lg:text-[9rem] xl:text-[10rem] font-black text-foreground leading-[0.9] tracking-tighter mb-6 sm:mb-10 lowercase font-display"
          >
            sujal
            <br />
            lamichhane
          </motion.h1>

          {/* Role subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground mb-12 tracking-wide"
          >
            Certified Ethical Hacker · Cybersecurity Professional
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.4 }}
            className="flex items-center justify-center gap-3 sm:gap-4"
          >
            <Link
              to="/about"
              className="glass-button-primary"
            >
              More about me
            </Link>
            <button
              onClick={scrollToWork}
              className="glass-button-secondary"
            >
              View work
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
