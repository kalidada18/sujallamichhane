
import { motion } from "framer-motion";

export const HeroName = () => {
  return (
    <motion.h1 
      className="text-2xl sm:text-3xl md:text-5xl font-bold relative mt-4 sm:mt-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.5 }}
    >
      <motion.div
        className="inline-block"
        animate={{
          background: ["linear-gradient(45deg, #9b87f5, #7E69AB)", "linear-gradient(45deg, #8B5CF6, #D946EF)"],
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent"
        }}
        transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      >
        Sujal Lamichhane
      </motion.div>
    </motion.h1>
  );
};
