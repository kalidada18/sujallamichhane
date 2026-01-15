import { motion, useInView } from "framer-motion";
import { Award, FolderKanban, Briefcase } from "lucide-react";
import { useRef } from "react";

const stats = [
  {
    icon: Briefcase,
    value: "3+",
    label: "Knowledge Experience",
    description: "Cybersecurity & Networking"
  },
  {
    icon: Award,
    value: "3",
    label: "Certifications",
    description: "CEH, ISO 27001, Fortinet"
  },
  {
    icon: FolderKanban,
    value: "2",
    label: "Projects",
    description: "Security focused"
  }
];

export const StatsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 relative">
      <div className="responsive-container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              className="group"
            >
              <div className="relative p-8 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-border transition-colors duration-300">
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-14 h-14 rounded-full bg-muted/50 flex items-center justify-center">
                    <stat.icon className="h-6 w-6 text-muted-foreground" />
                  </div>
                </div>
                
                {/* Value */}
                <motion.div 
                  className="text-center mb-3"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.1 + 0.2
                  }}
                >
                  <span className="text-5xl sm:text-6xl font-light text-foreground tracking-tight">
                    {stat.value}
                  </span>
                </motion.div>
                
                {/* Label */}
                <div className="text-center">
                  <h3 className="text-base font-medium text-foreground mb-1">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {stat.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};