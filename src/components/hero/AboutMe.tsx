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
      className="py-16 sm:py-20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Profile Photo */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6, type: "spring", stiffness: 100 }}
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-xl animate-pulse"></div>
            <img 
              src={profileImage}
              alt="Sujal Lamichhane - Certified Ethical Hacker v13 and Cybersecurity Professional"
              className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full object-cover border-4 border-indigo-500/30 shadow-2xl hover:border-indigo-400/50 transition-all duration-300"
              loading="eager"
            />
          </div>
        </motion.div>

        {/* Animated Name */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide mb-2">
            {displayedName}
            <motion.span
              className="inline-block w-1 h-8 sm:h-10 md:h-12 bg-indigo-400 ml-1"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </h2>
        </motion.div>

        {/* Certified Ethical Hacker - Red Text */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-red-500">
            Certified Ethical Hacker v13
          </p>
        </motion.div>

        {/* Professional Title */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <p className="text-lg sm:text-xl md:text-2xl text-indigo-300 font-semibold">
            Information Security Researcher | Red Team | Threat Intelligence Analyst
          </p>
        </motion.div>

        {/* About Text */}
        <motion.div
          className="space-y-5 sm:space-y-6 text-gray-300 text-base sm:text-lg leading-relaxed px-6 sm:px-12 md:px-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <p className="text-justify hyphens-auto" style={{ textAlignLast: 'left' }}>
            As a dedicated cybersecurity professional, I bring extensive expertise in network security, penetration testing, and digital forensics. My technical proficiency covers ethical hacking methodologies, advanced threat analysis, and security operations management, backed by hands-on experience in designing secure network architectures, performing comprehensive vulnerability assessments, and executing sophisticated cyber threat investigations.
          </p>
          
          <p className="text-justify hyphens-auto" style={{ textAlignLast: 'left' }}>
            My professional focus lies in cybersecurity research and development, where I conduct controlled penetration testing scenarios within isolated environments, applying cutting-edge forensic methodologies for malware analysis, network traffic inspection, and incident response.
          </p>
          
          <p className="text-justify hyphens-auto" style={{ textAlignLast: 'left' }}>
            Looking ahead, my strategic vision is to establish a specialized cybersecurity and digital forensics consultancy aimed at strengthening organizational digital resilience, advancing cybercrime investigation capabilities, and contributing to Nepal&apos;s evolving cybersecurity landscape. I remain committed to driving innovation in cyber defense technologies and fostering a more secure digital ecosystem for the future.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};