import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { Award, FolderKanban, Briefcase } from "lucide-react";
import { useRef, useEffect } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const stats = [
  {
    icon: Briefcase,
    value: 3,
    suffix: "+",
    label: "Years of Knowledge",
    description: "Cybersecurity & Networking"
  },
  {
    icon: Award,
    value: 3,
    suffix: "",
    label: "Certifications",
    description: "CEH, ISO 27001, Fortinet"
  },
  {
    icon: FolderKanban,
    value: 2,
    suffix: "",
    label: "Projects",
    description: "Security focused"
  }
];

const AnimatedNumber = ({ value, suffix, isInView }: { value: number; suffix: string; isInView: boolean }) => {
  const spring = useSpring(0, { duration: 1500, bounce: 0 });
  const display = useTransform(spring, (current) => Math.round(current));

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  return (
    <motion.span>
      {useTransform(display, (val) => `${val}${suffix}`)}
    </motion.span>
  );
};

export const StatsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 md:py-32 relative bg-background">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent pointer-events-none" />
      
      <div className="responsive-container relative z-10">
        <ScrollReveal direction="up" duration={0.6}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="flex-1 relative cursor-pointer group"
              >
                {/* Vertical divider - desktop only */}
                {index > 0 && (
                  <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 h-24 w-px bg-gradient-to-b from-transparent via-border to-transparent" />
                )}
                
                {/* Horizontal divider - mobile only */}
                {index > 0 && (
                  <div className="sm:hidden absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                )}
                
                <div className="text-center py-6 sm:py-10 px-4 sm:px-6">
                  {/* Icon with enhanced styling */}
                  <div className="flex justify-center mb-6 sm:mb-8">
                    <motion.div 
                      className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br from-muted/80 to-muted/30 flex items-center justify-center border border-border/50 group-hover:border-accent/30 transition-all duration-300"
                      whileHover={{ rotate: 5 }}
                    >
                      <stat.icon className="h-6 w-6 sm:h-8 sm:w-8 text-foreground/70 group-hover:text-accent transition-colors duration-300" strokeWidth={1.5} />
                    </motion.div>
                  </div>
                  
                  {/* Value with gradient on hover */}
                  <div className="mb-3 sm:mb-4">
                    <span className="text-5xl sm:text-6xl md:text-7xl font-light text-foreground tracking-tight group-hover:text-gradient-animated transition-all duration-500">
                      <AnimatedNumber value={stat.value} suffix={stat.suffix} isInView={isInView} />
                    </span>
                  </div>
                  
                  {/* Label */}
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1.5">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-muted-foreground font-medium">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};