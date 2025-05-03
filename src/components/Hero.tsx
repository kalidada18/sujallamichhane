
import { motion } from "framer-motion";
import { HeroBackground } from "./hero/HeroBackground";
import { HeroAvatar } from "./hero/HeroAvatar";
import { HeroName } from "./hero/HeroName";
import { AboutMe } from "./hero/AboutMe";

export const Hero = () => {
  return (
    <section className="min-h-screen relative overflow-hidden bg-[#050A12] px-4 sm:px-6">
      <HeroBackground />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-5 sm:space-y-7 pt-16 sm:pt-24"
        >
          <HeroAvatar />
          <HeroName />
          
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <motion.h2 
              className="text-xl sm:text-2xl md:text-5xl font-bold text-cyber-accent"
              animate={{
                textShadow: [
                  "0 0 8px rgba(20, 184, 166, 0.3)",
                  "0 0 12px rgba(20, 184, 166, 0.5)",
                  "0 0 8px rgba(20, 184, 166, 0.3)"
                ]
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              Ethical Hacker & Cyber Security Enthusiast
            </motion.h2>
            
            <motion.div 
              className="relative max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple/5 via-cyber-accent/5 to-cyber-blue/5 backdrop-blur-sm rounded-lg" />
              <p className="relative z-10 text-sm sm:text-base md:text-lg text-cyber-light/90 py-2 px-4 italic font-light">
                "Constantly exploring new ways to protect digital space."
              </p>
            </motion.div>
          </motion.div>

          <AboutMe />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
