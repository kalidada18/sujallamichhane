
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
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-playfair tracking-wider">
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
            I'm Sujal, a dedicated cybersecurity professional with expertise in ethical hacking and digital protection. My extensive background encompasses digital forensics, incident response, and sophisticated network security implementations. I excel at identifying vulnerabilities before they can be exploited, conducting thorough malware traffic analysis, and implementing robust security protocols.
          </p>
          <p className="text-sm sm:text-base md:text-lg font-sans text-cyber-light/90 leading-relaxed mt-4">
            Throughout my career, I've developed a methodical approach to addressing complex security challenges while staying ahead of emerging threats. My vision is to elevate Nepal's cybersecurity landscape through innovative projects, continuous knowledge expansion, and education initiatives that empower individuals and organizations to navigate the digital world securely. I'm committed to excellence and believe that the strongest security systems are built on a foundation of ethical practice and technical precision.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
