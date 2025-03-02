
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
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {/* Optimized background elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple/10 via-cyber-accent/10 to-cyber-blue/10 backdrop-blur-md rounded-xl" />
        <div className="absolute inset-0 rounded-xl border border-white/10 bg-gradient-to-r from-cyber-purple/20 via-cyber-accent/20 to-cyber-blue/20 opacity-60" />
        
        {/* Content */}
        <div className="relative z-10 p-6 sm:p-8">
          <p className="text-sm sm:text-base md:text-lg font-sans text-cyber-light/90 leading-relaxed">
            As a Cybersecurity Researcher at Hacker's Gurucul and pursuing my Bachelor's in Computer Science & Information Technology, I specialize in penetration testing and vulnerability assessment. I'm certified in ethical hacking and CompTIA Security+, and have a proven track record identifying critical security flaws in international organizations. Based in Nepal, I'm passionate about building secure digital infrastructures and sharing knowledge through my work as a professional speaker on cybersecurity topics. My mission is to strengthen digital defenses through practical, innovative security solutions.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
