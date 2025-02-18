
import { motion } from "framer-motion";

export const AboutMe = () => {
  return (
    <motion.div 
      className="mt-6 sm:mt-8 mb-16 sm:mb-20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
    >
      <motion.h3 
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 sm:mb-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        About Me
      </motion.h3>
      <motion.div 
        className="text-sm sm:text-base md:text-lg font-sans text-cyber-light/70 max-w-3xl mx-auto px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <p className="leading-relaxed">
          I am a dedicated cybersecurity professional with a passion for protecting digital assets and securing information systems. Specializing in ethical hacking, penetration testing, and vulnerability assessments, I leverage my expertise in Kali Linux and advanced security frameworks to stay ahead of evolving cyber threats. My methodical approach ensures robust security implementations, risk mitigation, and effective incident response. With hands-on experience in cutting-edge security tools, I translate complex technical concepts into actionable solutions. Continuously learning and adapting, I strive to strengthen cybersecurity defenses and contribute to a safer digital landscape.
        </p>
      </motion.div>
    </motion.div>
  );
};
