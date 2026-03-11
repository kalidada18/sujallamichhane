import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import profileImage from "@/assets/sujal-profile.webp";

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
        {/* Profile photo + Currently at badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-3 mb-10 sm:mb-14"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-border">
            <img
              src={profileImage}
              alt="Sujal Lamichhane"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          <div className="text-left">
            <p className="text-xs sm:text-sm text-muted-foreground">Currently at</p>
            <p className="text-sm sm:text-base font-bold text-foreground">CryptoGen Nepal<span className="text-accent">.</span></p>
          </div>
        </motion.div>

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
            className="inline-flex items-center justify-center px-7 py-3.5 sm:px-9 sm:py-4 rounded-full bg-foreground text-background font-medium text-sm sm:text-base transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
          >
            More about me
          </Link>
          <button
            onClick={scrollToWork}
            className="inline-flex items-center justify-center px-7 py-3.5 sm:px-9 sm:py-4 rounded-full border border-border text-foreground font-medium text-sm sm:text-base transition-all duration-200 hover:bg-foreground hover:text-background hover:-translate-y-0.5"
          >
            View work
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
