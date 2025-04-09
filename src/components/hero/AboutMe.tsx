
import { motion } from "framer-motion";

export const AboutMe = () => {
  return (
    <motion.div 
      className="mt-8 sm:mt-10 mb-12 sm:mb-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.6 }}
    >
      <motion.div 
        className="text-center mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-playfair tracking-wide mb-6 animate-glow">
          About Me
        </h3>
      </motion.div>
      <motion.div 
        className="relative max-w-3xl mx-auto rounded-lg overflow-hidden"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        {/* Dark glass background */}
        <div className="absolute inset-0 bg-[#111536]/70 backdrop-blur-sm rounded-lg" />
        
        {/* Content */}
        <div className="relative z-10 p-5 sm:p-8">
          <p className="text-sm sm:text-base text-blue-50/90 leading-relaxed">
            As a dedicated cybersecurity professional, I specialize in ethical hacking and digital forensics, 
            driven by my commitment to protect digital ecosystems. My expertise includes incident response, 
            network security, and vulnerability assessment. Based in Nepal, I'm working to advance local 
            cybersecurity standards by implementing practical solutions and sharing knowledge. I believe 
            strong security measures are the foundation of technological progress in our increasingly 
            connected world.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
