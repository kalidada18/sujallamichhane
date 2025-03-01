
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
            Driven by a profound interest in safeguarding digital ecosystems, I'm Sujal Lamichhane, a dedicated cybersecurity professional with expertise in ethical hacking and digital forensics. Throughout my career, I've developed a comprehensive skill set in incident response, network security, and vulnerability assessment. My work focuses on proactively identifying security weaknesses through methodical analysis of malware traffic patterns and rigorous penetration testing protocols. As I continue to expand my knowledge in this rapidly evolving field, I remain committed to elevating Nepal's cybersecurity standards through practical implementations and sharing critical insights with the wider community. My professional journey is guided by the belief that robust security measures are essential foundations for technological advancement.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
