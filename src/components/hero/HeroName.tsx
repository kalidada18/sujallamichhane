
import { motion } from "framer-motion";

export const HeroName = () => {
  return (
    <motion.h1 
      className="text-3xl sm:text-4xl md:text-6xl font-bold relative mt-6 sm:mt-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
    >
      <motion.div
        className="inline-block"
        animate={{
          background: ["linear-gradient(45deg, #9b87f5, #7E69AB)", "linear-gradient(45deg, #8B5CF6, #D946EF)", "linear-gradient(45deg, #6E59A5, #9b87f5)"],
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
