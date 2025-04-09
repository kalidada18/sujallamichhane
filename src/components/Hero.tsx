
import { motion } from "framer-motion";
import { HeroBackground } from "./hero/HeroBackground";
import { HeroAvatar } from "./hero/HeroAvatar";
import { HeroName } from "./hero/HeroName";
import { AboutMe } from "./hero/AboutMe";
import { ChevronDown } from "lucide-react";

export const Hero = () => {
  return (
    <section className="min-h-screen relative overflow-hidden bg-[#0a1021] px-4 sm:px-6 flex items-center justify-center">
      <HeroBackground />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center space-y-4 sm:space-y-6 pt-16 sm:pt-24"
        >
          <HeroAvatar />
          <HeroName />
          
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h2 className="text-xl sm:text-2xl md:text-4xl font-bold text-[#5d68e9] animate-glow">
              Ethical Hacker & Cyber Security Enthusiast
            </h2>
            <motion.div 
              className="relative max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div className="absolute inset-0 bg-[#111536]/60 backdrop-blur-sm rounded-lg" />
              <p className="relative z-10 text-sm sm:text-base md:text-lg text-blue-100/90 py-3 px-4 italic font-light">
                "Constantly exploring new ways to protect digital space."
              </p>
            </motion.div>
          </motion.div>

          <AboutMe />
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
          >
            <ChevronDown className="h-8 w-8 text-[#8e7bef]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
