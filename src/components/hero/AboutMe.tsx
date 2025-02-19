
import { motion } from "framer-motion";

export const AboutMe = () => {
  return (
    <motion.div 
      className="mt-6 sm:mt-8 mb-16 sm:mb-20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
    >
      <motion.div 
        className="text-center mb-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue animate-glow">
          About Me
        </h3>
      </motion.div>
      <motion.div 
        className="relative max-w-3xl mx-auto rounded-xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple/10 via-cyber-accent/10 to-cyber-blue/10 backdrop-blur-xl rounded-xl" />
        
        {/* Border gradient */}
        <div className="absolute inset-0 rounded-xl border border-white/10 bg-gradient-to-r from-cyber-purple/20 via-cyber-accent/20 to-cyber-blue/20 opacity-50" />
        
        {/* Content */}
        <div className="relative z-10 p-6 sm:p-8">
          <p className="text-sm sm:text-base md:text-lg font-sans text-cyber-light/90 leading-relaxed">
            A dedicated cybersecurity professional with a passion for protecting digital assets and securing information systems. Specializing in ethical hacking, penetration testing, and vulnerability assessments, I leverage my expertise in Kali Linux and advanced security frameworks to stay ahead of evolving cyber threats. My methodical approach ensures robust security implementations, risk mitigation, and effective incident response. With hands-on experience in cutting-edge security tools, I translate complex technical concepts into actionable solutions. Continuously learning and adapting, I strive to strengthen cybersecurity defenses and contribute to a safer digital landscape.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
