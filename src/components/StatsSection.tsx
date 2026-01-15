import { motion, useInView } from "framer-motion";
import { Award, FolderKanban, Briefcase } from "lucide-react";
import { useRef } from "react";

const stats = [
  {
    icon: Briefcase,
    value: "3+",
    label: "Years of Knowledge",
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
    <section ref={sectionRef} className="py-20 sm:py-28 relative bg-background">
      <div className="responsive-container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-stretch justify-center"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              className="flex-1 relative"
            >
              {/* Vertical divider */}
              {index > 0 && (
                <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 h-24 w-px bg-border/50" />
              )}
              
              {/* Left border accent on first card */}
              {index === 0 && (
                <div className="hidden sm:block absolute left-0 top-8 bottom-8 w-px bg-border/30 rounded-full" />
              )}
              
              <div className="text-center py-8 px-6">
                {/* Icon */}
                <div className="flex justify-center mb-8">
                  <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center">
                    <stat.icon className="h-7 w-7 text-muted-foreground" strokeWidth={1.5} />
                  </div>
                </div>
                
                {/* Value */}
                <motion.div 
                  className="mb-4"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.1 + 0.2
                  }}
                >
                  <span className="text-6xl sm:text-7xl font-extralight text-foreground tracking-tight">
                    {stat.value}
                  </span>
                </motion.div>
                
                {/* Label */}
                <h3 className="text-base font-medium text-foreground mb-1">
                  {stat.label}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};