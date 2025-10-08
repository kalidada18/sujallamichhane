import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import profileImage from "@/assets/sujal-profile.webp";

export const AboutMe = () => {
  const fullName = "Sujal Lamichhane";
  const [displayedName, setDisplayedName] = useState("");

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullName.length) {
        setDisplayedName(fullName.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      className="responsive-margin py-12 sm:py-16"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
    >
      <motion.div 
        className="text-center mb-8 sm:mb-12"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <h3 className="heading-lg text-white font-playfair tracking-wider mb-12">
          About Me
        </h3>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {/* Profile Photo */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-blue-500/30 blur-2xl animate-pulse"></div>
            <img 
              src={profileImage}
              alt="Sujal Lamichhane - Certified Ethical Hacker v13 and Cybersecurity Professional"
              className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full object-cover border-4 border-indigo-500/30 shadow-2xl"
              loading="eager"
            />
          </div>
        </motion.div>

        {/* Animated Name */}
        <motion.div
          className="text-center mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide font-playfair">
            {displayedName}
            <motion.span
              className="inline-block w-1 h-8 sm:h-10 md:h-12 bg-indigo-400 ml-1"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </h2>
        </motion.div>

        {/* About Text */}
        <motion.div
          className="bg-gradient-to-br from-[#0d1b2a] to-[#1b263b] rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl border border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="space-y-5 text-[#e0e6ed] text-base sm:text-lg leading-relaxed">
            <p className="text-justify">
              As a dedicated cybersecurity professional, I bring extensive expertise in network security, penetration testing, and digital forensics. My technical proficiency covers ethical hacking methodologies, advanced threat analysis, and security operations management, backed by hands-on experience in designing secure network architectures, performing comprehensive vulnerability assessments, and executing sophisticated cyber threat investigations.
            </p>
            
            <p className="text-justify">
              My professional focus lies in cybersecurity research and development, where I conduct controlled penetration testing scenarios within isolated environments, applying cutting-edge forensic methodologies for malware analysis, network traffic inspection, and incident response.
            </p>
            
            <p className="text-justify">
              Looking ahead, my strategic vision is to establish a specialized cybersecurity and digital forensics consultancy aimed at strengthening organizational digital resilience, advancing cybercrime investigation capabilities, and contributing to Nepal's evolving cybersecurity landscape.
              I remain committed to driving innovation in cyber defense technologies and fostering a more secure digital ecosystem for the future.
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};