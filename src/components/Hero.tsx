
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { HeroBackground } from "./hero/HeroBackground";
import { HeroName } from "./hero/HeroName";
import { AboutMe } from "./hero/AboutMe";

export const Hero = () => {
  // Use refs and InView hook for performance optimization
  const aboutRef = useRef(null);
  const isAboutInView = useInView(aboutRef, { once: true, margin: "-100px" });
  
  // State for animated greeting
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  
  const fullText = "Hi I'm Sujal Lamichhane";
  
  useEffect(() => {
    let currentIndex = 0;
    let direction = 1; // 1 for forward, -1 for backward
    
    const typeInterval = setInterval(() => {
      if (direction === 1) {
        // Typing forward
        if (currentIndex <= fullText.length) {
          setDisplayText(fullText.slice(0, currentIndex));
          currentIndex++;
        } else {
          direction = -1;
          currentIndex = fullText.length;
          setTimeout(() => {}, 2000); // Pause at full text
        }
      } else {
        // Typing backward
        if (currentIndex >= 0) {
          setDisplayText(fullText.slice(0, currentIndex));
          currentIndex--;
        } else {
          direction = 1;
          currentIndex = 0;
          setTimeout(() => {}, 1000); // Pause at empty
        }
      }
    }, 150);
    
    // Reset every 20 seconds
    const resetInterval = setInterval(() => {
      currentIndex = 0;
      direction = 1;
      setDisplayText("");
    }, 20000);
    
    return () => {
      clearInterval(typeInterval);
      clearInterval(resetInterval);
    };
  }, []);
  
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
    <section className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#0B1426] via-[#1A2332] to-[#0F1729] px-4 sm:px-6">
      <HeroBackground />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-8 sm:space-y-12 pt-24 sm:pt-32"
        >
          {/* Animated Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-slate-300 tracking-wide">
              {displayText}
              <span className="animate-pulse text-blue-400">|</span>
            </h1>
          </motion.div>
          
          <HeroName />
          
          <motion.div
            className="space-y-8"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold leading-relaxed">
              {subtitleArray.map((char, index) => (
                <motion.span
                  key={`subtitle-${index}`}
                  className={`inline-block ${char === " " ? "mr-1" : ""}`}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={letterVariants}
                  style={{ color: "#60A5FA" }}
                >
                  {char}
                </motion.span>
              ))}
            </h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3, duration: 0.8 }}
              className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light"
            >
              Specialized in penetration testing, vulnerability assessment, and advanced threat detection. 
              Building secure digital infrastructures with cutting-edge cybersecurity solutions.
            </motion.p>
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
