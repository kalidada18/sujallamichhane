
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { HeroBackground } from "./hero/HeroBackground";
import { AboutMe } from "./hero/AboutMe";

export const Hero = () => {
  return (
    <section className="min-h-screen relative overflow-hidden bg-[#0A1020] px-4 sm:px-6">
      <HeroBackground />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center space-y-6 sm:space-y-8 pt-24 sm:pt-32"
        >
          <AboutMe />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
