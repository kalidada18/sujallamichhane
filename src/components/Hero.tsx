
import { motion } from "framer-motion";
import { HeroBackground } from "./hero/HeroBackground";
import { HeroAvatar } from "./hero/HeroAvatar";
import { HeroName } from "./hero/HeroName";
import { AboutMe } from "./hero/AboutMe";

export const Hero = () => {
  return (
    <section className="min-h-screen relative overflow-hidden bg-[#0A1020] px-4 sm:px-6">
      <HeroBackground />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-6 sm:space-y-8 pt-20 sm:pt-32"
        >
          <HeroAvatar />
          <HeroName />
          
          <motion.div
            className="space-y-4 mt-6 sm:mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h2 className="text-xl sm:text-2xl md:text-5xl font-bold text-cyber-accent">
              Ethical Hacker & Cybersecurity Expert
            </h2>
          </motion.div>

          <AboutMe />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
