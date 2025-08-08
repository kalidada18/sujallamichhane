
import { motion, useSpring } from "framer-motion";
import { useState, useEffect } from "react";
import { GraduationCap } from "lucide-react";

export const HeroName = () => {
  const fullText = "Hi, I'm Sujal Lamichhane";
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 3D tilt animation using framer-motion springs
  const rotateX = useSpring(0, { stiffness: 150, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const MAX = 12; // degrees
    rotateX.set(-py * MAX);
    rotateY.set(px * MAX);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };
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
    }, 80); // Faster typing speed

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
        
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformPerspective: 900 }}
          className="will-change-transform [transform-style:preserve-3d]"
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white min-h-[1.2em] flex items-center">
            <span
              style={{
                textShadow: "0 0 10px rgba(79, 70, 229, 0.4), 0 0 20px rgba(79, 70, 229, 0.2)"
              }}
              className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-blue via-cyber-accent to-cyber-purple"
            >
              {displayText}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="text-indigo-300"
              >
                |
              </motion.span>
            </span>
          </h1>
        </motion.div>
      </div>
      
      <motion.blockquote
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="text-lg md:text-xl text-gray-300 mt-4 max-w-2xl mx-auto text-center italic"
      >
        <span className="text-indigo-400 text-2xl">"</span>
        Dedicated to continuously exploring new methodologies to secure the digital realm.
        <span className="text-indigo-400 text-2xl">"</span>
      </motion.blockquote>
    </motion.div>
  );
};
