import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Shield, Target, Eye, Cpu } from "lucide-react";
import profileImage from "@/assets/sujal-profile.jpg";

const expertiseAreas = [
  { icon: Shield, label: "Blue Team", description: "Defensive Security" },
  { icon: Target, label: "Red Team", description: "Offensive Security" },
  { icon: Eye, label: "SIEM/SOAR", description: "Security Operations" },
  { icon: Cpu, label: "EDR", description: "Endpoint Protection" },
];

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
      <div className="max-w-5xl mx-auto px-4">
        {/* Main Card */}
        <motion.div
          className="relative bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {/* Decorative gradient orbs */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 p-8 sm:p-12 lg:p-16">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mb-10">
              {/* Profile Photo */}
              <motion.div
                className="flex-shrink-0"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6, type: "spring", stiffness: 100 }}
              >
                <div className="relative group">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-red-500 blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-300" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-red-500 p-1">
                    <div className="w-full h-full rounded-full bg-slate-900" />
                  </div>
                  <img 
                    src={profileImage}
                    alt="Sujal Lamichhane - Certified Ethical Hacker v13 and Cybersecurity Professional"
                    className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover border-2 border-slate-700 shadow-2xl"
                    loading="eager"
                  />
                </div>
              </motion.div>

              {/* Name and Title */}
              <div className="text-center lg:text-left flex-1">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-wide mb-3">
                    {displayedName}
                    <motion.span
                      className="inline-block w-1 h-8 sm:h-10 lg:h-12 bg-indigo-400 ml-1"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  </h2>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="mb-3"
                >
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30">
                    <Shield className="w-4 h-4 text-red-400" />
                    <span className="text-red-400 font-semibold text-sm sm:text-base">Certified Ethical Hacker v13</span>
                  </span>
                </motion.div>

                <motion.p
                  className="text-base sm:text-lg text-indigo-300/80 font-medium"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                >
                  Information Security Researcher | Red Team | Threat Intelligence Analyst
                </motion.p>
              </div>
            </div>

            {/* Expertise Tags */}
            <motion.div
              className="flex flex-wrap justify-center lg:justify-start gap-3 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              {expertiseAreas.map((area, index) => (
                <motion.div
                  key={area.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-indigo-500/50 hover:bg-slate-800/80 transition-all duration-300"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.3 }}
                >
                  <area.icon className="w-4 h-4 text-indigo-400" />
                  <div>
                    <p className="text-white text-sm font-medium">{area.label}</p>
                    <p className="text-slate-400 text-xs">{area.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent mb-10" />

            {/* About Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-indigo-500 rounded-full" />
                About Me
              </h3>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed text-justify" style={{ textAlignLast: 'left' }}>
                I am a motivated cybersecurity professional and bachelor&apos;s-level cybersecurity student with a strong focus on ethical hacking, threat detection, and defensive security operations. My expertise spans Red Team and Blue Team practices, with hands-on exposure to SIEM, SOAR (Security Orchestration, Automation, and Response), and EDR (Endpoint Detection and Response) technologies. I understand the full security operations lifecycle—from attack simulation and detection engineering to automated incident response and endpoint-level threat containment. My goal is to design efficient, scalable, and intelligence-driven security solutions that reduce response time, enhance visibility, and improve organizational cyber resilience.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};