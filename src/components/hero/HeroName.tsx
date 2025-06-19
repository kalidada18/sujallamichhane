
import { motion } from "framer-motion";

export const HeroName = () => {
  const nameArray = "Sujal Lamichhane".split("");
  
  // Animation variants for text characters
  const letterVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.8 + i * 0.05,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <motion.h1 
      className="text-4xl sm:text-5xl md:text-7xl font-bold relative mt-8 sm:mt-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
    >
      {nameArray.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className={`inline-block ${char === " " ? "mr-3" : ""}`}
          custom={index}
          initial="hidden"
          animate="visible"
          variants={letterVariants}
          style={{ 
            color: "#F8FAFC",
            textShadow: "0 0 30px rgba(96, 165, 250, 0.3), 0 0 60px rgba(96, 165, 250, 0.1)"
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.h1>
  );
};
