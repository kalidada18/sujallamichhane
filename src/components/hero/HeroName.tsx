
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
          background: [
            "linear-gradient(45deg, #14B8A6, #0D9488)", 
            "linear-gradient(45deg, #0891B2, #14B8A6)", 
            "linear-gradient(45deg, #0D9488, #14B8A6)"
          ],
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
