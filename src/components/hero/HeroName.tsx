
import { motion } from "framer-motion";

export const HeroName = () => {
  const nameArray = "Sujal Lamichhane".split("");
  
  // Animation variants for text characters
  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + i * 0.05,
        duration: 0.4,
        ease: "easeOut"
      }
    })
  };

  return (
    <motion.h1 
      className="text-3xl sm:text-4xl md:text-6xl font-bold relative mt-6 sm:mt-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
    >
      {nameArray.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className={`inline-block ${char === " " ? "mr-2" : ""}`}
          custom={index}
          initial="hidden"
          animate="visible"
          variants={letterVariants}
          style={{ 
            color: "#4F46E5", // Changed to match the Ethical Hacker text color
            textShadow: "0 0 5px rgba(79, 70, 229, 0.3)"
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.h1>
  );
};
