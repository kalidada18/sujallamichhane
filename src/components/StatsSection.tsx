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
    <section ref={sectionRef} className="py-16 sm:py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/50 to-background" />
      
      {/* Subtle grid pattern */}
      <motion.div 
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.3 } : {}}
        transition={{ duration: 1 }}
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--muted-foreground) / 0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} 
      />

      <div className="responsive-container relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:gap-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                type: "spring",
                stiffness: 100
              }}
              className="relative group"
            >
              <div className="glass-card-enhanced text-center relative overflow-hidden">
                {/* Hover glow effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'radial-gradient(circle at 50% 50%, hsl(var(--accent) / 0.1), transparent 70%)'
                  }}
                />
                
                {/* Icon with animated ring */}
                <div className="relative inline-flex items-center justify-center mb-4">
                  <motion.div
                    className="absolute inset-0 rounded-full border border-primary/20"
                    animate={isInView ? {
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0, 0.5]
                    } : {}}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  />
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                    <stat.icon className="h-7 w-7 text-primary" />
                  </div>
                </div>
                
                {/* Value with counter animation */}
                <motion.div 
                  className="text-5xl sm:text-6xl font-bold mb-2"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.15 + 0.2,
                    type: "spring",
                    stiffness: 200
                  }}
                >
                  <span className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                </motion.div>
                
                <motion.div 
                  className="text-lg font-semibold text-foreground mb-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.15 + 0.3 }}
                >
                  {stat.label}
                </motion.div>
                <motion.div 
                  className="text-sm text-muted-foreground"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.15 + 0.4 }}
                >
                  {stat.description}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
