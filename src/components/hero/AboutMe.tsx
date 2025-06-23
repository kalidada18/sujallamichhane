
import { motion } from "framer-motion";

export const AboutMe = () => {
  return (
    <motion.div 
      className="mt-8 sm:mt-12 mb-16 sm:mb-24"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
    >
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-playfair tracking-wider">
          About Me
        </h3>
      </motion.div>
      <motion.div 
        className="relative max-w-4xl mx-auto rounded-xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {/* Enhanced background elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple/10 via-cyber-accent/10 to-cyber-blue/10 backdrop-blur-md rounded-xl" />
        <div className="absolute inset-0 rounded-xl border border-white/10 bg-gradient-to-r from-cyber-purple/20 via-cyber-accent/20 to-cyber-blue/20 opacity-60" />
        
        {/* Content with improved spacing and readability */}
        <div className="relative z-10 p-6 sm:p-8">
          <p className="text-sm sm:text-base md:text-lg font-sans text-cyber-light/90 leading-relaxed">
            As a dedicated cybersecurity professional, I bring comprehensive expertise in network security, penetration testing, and digital forensics. My technical proficiency encompasses ethical hacking methodologies, advanced threat analysis, and security operations management, complemented by extensive hands-on experience in designing secure network architectures, executing comprehensive vulnerability assessments, and conducting sophisticated cyber threat investigations.
          </p>
          
          <p className="text-sm sm:text-base md:text-lg font-sans text-cyber-light/90 leading-relaxed mt-4">
            My professional focus centers on cybersecurity research and development, where I conduct controlled penetration testing scenarios in isolated environments while employing cutting-edge forensic methodologies for malware analysis, network traffic inspection, and comprehensive incident response protocols.
          </p>
          
          <p className="text-sm sm:text-base md:text-lg font-sans text-cyber-light/90 leading-relaxed mt-4">
            My strategic vision involves establishing a specialized cybersecurity and digital forensics consultancy that will enhance organizational digital resilience, advance cybercrime investigation capabilities, and contribute significantly to Nepal's evolving cybersecurity infrastructure. I remain committed to driving innovation in cyber defense technologies and fostering a more secure digital ecosystem.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
