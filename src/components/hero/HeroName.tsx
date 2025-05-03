
import { motion } from "framer-motion";

export const HeroName = () => {
  return (
    <motion.h1 
      className="text-3xl sm:text-4xl md:text-6xl font-bold relative mt-6 sm:mt-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
    >
      <motion.div
        className="inline-block"
        animate={{
          background: ["linear-gradient(45deg, #1a365d, #2c5282)", "linear-gradient(45deg, #2a4365, #3182ce)", "linear-gradient(45deg, #1a365d, #2c5282)"],
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent"
        }}
        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      >
        Sujal Lamichhane
      </motion.div>
    </motion.h1>
  );
};
