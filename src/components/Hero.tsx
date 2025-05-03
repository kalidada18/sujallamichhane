
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { HeroBackground } from "./hero/HeroBackground";
import { HeroAvatar } from "./hero/HeroAvatar";
import { HeroName } from "./hero/HeroName";
import { AboutMe } from "./hero/AboutMe";

export const Hero = () => {
  // Use refs and InView hook for performance optimization
  const aboutRef = useRef(null);
  const isAboutInView = useInView(aboutRef, { once: true, margin: "-100px" });

  return (
    <section className="min-h-screen relative overflow-hidden bg-[#0A1020] px-4 sm:px-6">
      <HeroBackground />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center space-y-4 sm:space-y-6 pt-16 sm:pt-24"
        >
          <HeroAvatar />
          <HeroName />
          
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h2 className="text-xl sm:text-2xl md:text-5xl font-bold text-cyber-accent">
              Ethical Hacker & Cyber Security Enthusiast
            </h2>
            <motion.div 
              className="relative max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple/5 via-cyber-accent/5 to-cyber-blue/5 backdrop-blur-sm rounded-lg shadow-lg" />
              <p className="relative z-10 text-sm sm:text-base md:text-lg text-cyber-light/90 py-2 px-4 italic font-light">
                "Constantly exploring new ways to protect digital space."
              </p>
            </motion.div>
          </motion.div>

          {/* Optimize AboutMe section with intersection observer */}
          <div ref={aboutRef}>
            {isAboutInView && <AboutMe />}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
