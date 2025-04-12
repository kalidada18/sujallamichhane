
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
            I am a passionate cybersecurity student with a strong foundation in networking, penetration testing, and digital forensics. My expertise lies in ethical hacking, threat analysis, and security operations, with hands-on experience in setting up secure network infrastructures, conducting vulnerability assessments, and analyzing cyber threats.
          </p>
          
          <p className="text-sm sm:text-base md:text-lg font-sans text-cyber-light/90 leading-relaxed mt-4">
            I actively work on cybersecurity research, testing real-world attack scenarios in isolated environments, and leveraging advanced forensic techniques for malware analysis, traffic inspection, and incident response.
          </p>
          
          <p className="text-sm sm:text-base md:text-lg font-sans text-cyber-light/90 leading-relaxed mt-4">
            My aim is to build a cybersecurity and forensics company that strengthens digital safety, enhances cybercrime investigations, and contributes to Nepal's cybersecurity landscape. I am dedicated to innovating in cyber defense and ensuring a more secure digital future.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
