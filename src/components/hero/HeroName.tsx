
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
          background: [
            "linear-gradient(45deg, #9b87f5, #7E69AB)",
            "linear-gradient(45deg, #8B5CF6, #D946EF)",
            "linear-gradient(45deg, #6366F1, #8B5CF6)",
            "linear-gradient(45deg, #9b87f5, #7E69AB)"
          ],
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent"
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        Sujal Lamichhane
      </motion.div>
      
      {/* Animated decorative elements */}
      <motion.span 
        className="absolute -left-4 top-1/2 w-2 h-2 rounded-full bg-cyber-accent"
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut" 
        }}
      />
      
      <motion.span 
        className="absolute -right-4 top-1/2 w-2 h-2 rounded-full bg-cyber-purple"
        animate={{ 
          scale: [1.5, 1, 1.5],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      />
      
      <motion.div
        className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-0.5 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue"
        animate={{ 
          width: ["0%", "50%", "0%"],
          opacity: [0, 1, 0]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.h1>
  );
};
