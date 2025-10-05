
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { HeroBackground } from "./hero/HeroBackground";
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
          className="text-center space-y-6 sm:space-y-8 pt-24 sm:pt-32"
        >
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-white">Sujal Lamichhane</span>
          </motion.h1>
          
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-indigo-400">
              Cybersecurity & Digital Forensics Expert
            </h2>
            
            <p className="text-lg sm:text-xl md:text-2xl text-indigo-300 font-semibold">
              Certified Ethical Hacker v13 | Threat Intelligence Analyst | Malware Analyst
            </p>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-300">
              Specializing in Cyber Defense, Incident Response, Network Security & SIEM Solutions
            </p>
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
