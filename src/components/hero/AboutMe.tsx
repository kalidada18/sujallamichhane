
import { motion } from "framer-motion";

export const AboutMe = () => {
  return (
    <motion.div 
      className="responsive-margin"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
    >
      <motion.div 
        className="text-center mb-6 sm:mb-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <h3 className="heading-lg text-white font-playfair tracking-wider">
          About Me
        </h3>
      </motion.div>
      <motion.div 
        className="responsive-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="card-responsive">
          {/* Enhanced background elements */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple/10 via-cyber-accent/10 to-cyber-blue/10 backdrop-blur-md rounded-xl" />
          <div className="absolute inset-0 rounded-xl border border-white/10 bg-gradient-to-r from-cyber-purple/20 via-cyber-accent/20 to-cyber-blue/20 opacity-60" />
          
          {/* Content with improved responsive spacing */}
          <div className="relative z-10 space-mobile">
            <p className="paragraph text-cyber-light/90">
              <strong>Sujal Lamichhane</strong> is a dedicated cybersecurity professional with comprehensive expertise in network security, penetration testing, and digital forensics. As a Certified Ethical Hacker v13, Sujal's technical proficiency encompasses ethical hacking methodologies, advanced threat analysis, and security operations management, complemented by extensive hands-on experience in designing secure network architectures, executing comprehensive vulnerability assessments, and conducting sophisticated cyber threat investigations.
            </p>
            
            <p className="paragraph text-cyber-light/90">
              Sujal's professional focus centers on cybersecurity research and development, specializing in threat intelligence analysis, malware analysis, and incident response. With expertise in SIEM solutions like Wazuh and network security tools like PfSense, Sujal conducts controlled penetration testing scenarios in isolated environments while employing cutting-edge forensic methodologies for malware analysis, network traffic inspection, and comprehensive incident response protocols.
            </p>
            
            <p className="paragraph text-cyber-light/90">
              Sujal Lamichhane's strategic vision involves establishing a specialized cybersecurity and digital forensics consultancy in Nepal that will enhance organizational digital resilience, advance cybercrime investigation capabilities, and contribute significantly to Nepal's evolving cybersecurity infrastructure. Committed to driving innovation in cyber defense technologies, Sujal continues to foster a more secure digital ecosystem through ethical hacking and comprehensive security solutions.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
