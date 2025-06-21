
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { GraduationCap } from "lucide-react";

export const HeroName = () => {
  const fullText = "Hi, I'm Sujal Lamichhane";
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isTyping) {
        if (currentIndex < fullText.length) {
          setDisplayText(fullText.slice(0, currentIndex + 1));
          setCurrentIndex(currentIndex + 1);
        } else {
          setTimeout(() => {
            setIsTyping(false);
          }, 500);
        }
      } else {
        if (currentIndex > 0) {
          setDisplayText(fullText.slice(0, currentIndex - 1));
          setCurrentIndex(currentIndex - 1);
        } else {
          setIsTyping(true);
        }
      }
    }, 80);

    return () => clearInterval(interval);
  }, [currentIndex, isTyping, fullText]);

  return (
    <motion.div 
      className="relative mt-6 sm:mt-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex items-center justify-center gap-4 mb-6">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
          className="p-3 rounded-full bg-indigo-600/20 border border-indigo-500/30"
        >
          <GraduationCap className="h-8 w-8 text-indigo-400" />
        </motion.div>
        
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white min-h-[1.2em] flex items-center">
          <span
            style={{ 
              textShadow: "0 0 10px rgba(79, 70, 229, 0.4), 0 0 20px rgba(79, 70, 229, 0.2)"
            }}
          >
            {displayText}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="text-indigo-400"
            >
              |
            </motion.span>
          </span>
        </h1>
      </div>
      
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white leading-tight">
          Ethical Hacker & Cyber Security Enthusiast
        </h2>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 rounded-xl p-6 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="h-1 w-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
            <span className="text-cyan-400 font-semibold text-lg">My Aim</span>
          </div>
          <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
            Constantly exploring new ways to protect digital spaces through innovative cybersecurity solutions and ethical hacking practices.
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
