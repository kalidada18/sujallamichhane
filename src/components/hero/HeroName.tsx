
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { GraduationCap, Flag } from "lucide-react";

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
          // Hold for 0.5 second then start erasing
          setTimeout(() => {
            setIsTyping(false);
          }, 500);
        }
      } else {
        if (currentIndex > 0) {
          setDisplayText(fullText.slice(0, currentIndex - 1));
          setCurrentIndex(currentIndex - 1);
        } else {
          // Start typing again
          setIsTyping(true);
        }
      }
    }, 100); // Slightly slower typing speed for better readability

    return () => clearInterval(interval);
  }, [currentIndex, isTyping, fullText]);

  return (
    <motion.div 
      className="relative mt-6 sm:mt-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex items-center justify-center gap-4 mb-4">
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
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="text-center mt-6"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Flag className="h-6 w-6 text-red-500" />
          <div className="h-6 w-1 bg-gradient-to-b from-red-500 via-white to-red-500 rounded-full"></div>
          <div className="h-6 w-1 bg-gradient-to-b from-blue-500 via-white to-red-500 rounded-full"></div>
        </div>
        
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-red-400 via-white to-blue-400 bg-clip-text text-transparent mb-2">
          On a Mission to Secure Nepal's Digital Future
        </h2>
        
        <div className="flex justify-center">
          <div className="w-32 h-1 bg-gradient-to-r from-red-500 via-white to-blue-500 rounded-full"></div>
        </div>
      </motion.div>
    </motion.div>
  );
};
