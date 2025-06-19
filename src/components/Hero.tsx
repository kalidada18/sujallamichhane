
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Network, Eye, Terminal } from "lucide-react";
import { HeroBackground } from "./hero/HeroBackground";
import { HeroName } from "./hero/HeroName";
import { AboutMe } from "./hero/AboutMe";

export const Hero = () => {
  // Use refs and InView hook for performance optimization
  const aboutRef = useRef(null);
  const isAboutInView = useInView(aboutRef, { once: true, margin: "-100px" });
  
  // Animation settings for subtitle text
  const subtitleText = "Ethical Hacker & Cyber Security Enthusiast";
  const subtitleArray = subtitleText.split("");
  
  const letterVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.0 + i * 0.03,
        duration: 0.3,
        ease: "easeOut"
      }
    })
  };

  const securityTools = [
    { name: "pfSense", icon: Shield, description: "Firewall & Router" },
    { name: "Wazuh", icon: Eye, description: "SIEM Solution" },
    { name: "Suricata", icon: Network, description: "IDS/IPS" },
    { name: "Kali Linux", icon: Terminal, description: "Penetration Testing" }
  ];

  return (
    <section className="min-h-screen relative overflow-hidden bg-[#0A1020] px-4 sm:px-6">
      <HeroBackground />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center space-y-6 sm:space-y-8 pt-24 sm:pt-32"
        >
          <HeroName />
          
          <motion.div
            className="space-y-6"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
          >
            <h2 className="text-xl sm:text-2xl md:text-4xl font-bold">
              {subtitleArray.map((char, index) => (
                <motion.span
                  key={`subtitle-${index}`}
                  className={`inline-block ${char === " " ? "mr-1" : ""}`}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={letterVariants}
                  style={{ color: "#4F46E5" }}
                >
                  {char}
                </motion.span>
              ))}
            </h2>

            {/* Professional Security Integration Section */}
            <motion.div 
              className="relative max-w-4xl mx-auto mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 0.6 }}
            >
              <div className="mb-8">
                <h3 className="text-lg sm:text-xl font-semibold text-white/90 mb-4">
                  Multi-layer Security Integration with SIEM Solution
                </h3>
                <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-6"></div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {securityTools.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    className="relative group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3 + index * 0.2, duration: 0.5 }}
                  >
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-lg p-4 hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-indigo-500/10">
                      <tool.icon className="w-8 h-8 text-indigo-400 mx-auto mb-3" />
                      <h4 className="text-white font-medium text-sm mb-1">{tool.name}</h4>
                      <p className="text-white/60 text-xs">{tool.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                className="mt-8 relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4, duration: 0.5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-blue-500/5 backdrop-blur-sm rounded-lg shadow-lg" />
                <p className="relative z-10 text-sm sm:text-base text-white/80 py-3 px-6 italic font-light">
                  "Implementing comprehensive security architectures with real-time monitoring and threat detection capabilities."
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Optimize AboutMe section with intersection observer */}
          <div ref={aboutRef}>
            {isAboutInView && <AboutMe />}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
