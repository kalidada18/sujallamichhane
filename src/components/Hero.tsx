
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { HeroBackground } from "./hero/HeroBackground";
import { HeroName } from "./hero/HeroName";
import { AboutMe } from "./hero/AboutMe";

export const Hero = () => {
  // Use refs and InView hook for performance optimization
  const aboutRef = useRef(null);
  const isAboutInView = useInView(aboutRef, { once: true, margin: "-100px" });
  
  // Animation settings for subtitle text
  const subtitleText = "Ethical Hacker & Cyber Security Enthusiast";
  const subtitleArray = subtitleText.split("");
  
  const letterVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.5 + i * 0.03,
        duration: 0.3,
        ease: "easeOut"
      }
    })
  };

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
          <HeroName />
          
          <motion.div
            className="space-y-6"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
          >
            <h2 className="text-xl sm:text-2xl md:text-4xl font-bold">
              {subtitleArray.map((char, index) => (
                <motion.span
                  key={`subtitle-${index}`}
                  className={`inline-block ${char === " " ? "mr-1" : ""}`}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={letterVariants}
                  style={{ color: "#4F46E5" }}
                >
                  {char}
                </motion.span>
              ))}
            </h2>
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
