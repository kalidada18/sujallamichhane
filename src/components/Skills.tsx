
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Shield, Search, Server, Bell, Code } from "lucide-react";

const skills = [
  {
    title: "Cybersecurity & Threat Analysis",
    rating: 9,
    icon: Shield,
    description: "Expert-level security assessments, penetration testing, and vulnerability management",
  },
  {
    title: "OSINT & Digital Forensics",
    rating: 8,
    icon: Search,
    description: "Advanced Open-Source Intelligence methodologies and digital investigations",
  },
  {
    title: "Network Security & Administration",
    rating: 9,
    icon: Activity,
    description: "Advanced network security architecture and implementation",
  },
  {
    title: "Linux & Server Management",
    rating: 8,
    icon: Server,
    description: "Professional-grade Linux infrastructure deployment and security",
  },
  {
    title: "Security Monitoring Tools",
    rating: 9,
    icon: Bell,
    description: "Expert proficiency in Zabbix, Sophos, and Uptime Kuma",
  },
  {
    title: "Secure Application Development",
    rating: 8,
    icon: Code,
    description: "Building secure web applications and browser extensions with security-first approach",
  },
];

const getRatingColor = (rating: number) => {
  const baseColor = "bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue";
  return baseColor;
};

export const Skills = () => {
  const [activeSkillIndexes, setActiveSkillIndexes] = useState<number[]>([0, 1, 2]);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        setIsAnimating(true);
        setTimeout(() => {
          setActiveSkillIndexes(prevIndexes => {
            const newIndexes = [...prevIndexes];
            // Remove the first skill and add the next one in sequence
            newIndexes.shift();
            newIndexes.push((newIndexes[newIndexes.length - 1] + 1) % skills.length);
            return newIndexes;
          });
          setIsAnimating(false);
        }, 500); // Time for exit animation
      }
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [isAnimating]);

  return (
    <section className="py-16 sm:py-20 bg-cyber-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">Skills & Expertise</h2>
          <p className="text-sm sm:text-base text-cyber-light/60">Professional competencies and technical expertise</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {activeSkillIndexes.map((index) => {
              const IconComponent = skills[index].icon;
              return (
                <motion.div
                  key={skills[index].title}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="glass-card p-4 sm:p-6 rounded-lg transform transition-transform duration-300 hover:scale-[1.02]"
                >
                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-cyber-accent" />
                    <h3 className="text-lg sm:text-xl font-semibold text-white">{skills[index].title}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-cyber-light/60 mb-4">{skills[index].description}</p>
                  <div className="w-full bg-white/10 rounded-full h-2 sm:h-2.5 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${getRatingColor(skills[index].rating)}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${skills[index].rating * 10}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    />
                  </div>
                  <p className="text-right text-xs sm:text-sm text-cyber-light/60 mt-2 font-mono">
                    {skills[index].rating}/10
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
