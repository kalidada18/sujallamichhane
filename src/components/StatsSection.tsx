import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { Award, FolderKanban, Briefcase } from "lucide-react";
import { useRef, useEffect } from "react";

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
    <section ref={sectionRef} className="py-12 sm:py-20 md:py-28 relative bg-background">
      <div className="responsive-container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0"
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
              whileHover={{ scale: 1.05 }}
              className="flex-1 relative cursor-pointer"
            >
              {/* Vertical divider - desktop only */}
              {index > 0 && (
                <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 h-20 w-px bg-border/50" />
              )}
              
              {/* Horizontal divider - mobile only */}
              {index > 0 && (
                <div className="sm:hidden absolute top-0 left-1/4 right-1/4 h-px bg-border/30" />
              )}
              
              <div className="text-center py-4 sm:py-8 px-4 sm:px-6">
                {/* Icon */}
                <div className="flex justify-center mb-4 sm:mb-8">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-muted/30 flex items-center justify-center">
                    <stat.icon className="h-5 w-5 sm:h-7 sm:w-7 text-muted-foreground" strokeWidth={1.5} />
                  </div>
                </div>
                
                {/* Value */}
                <div className="mb-2 sm:mb-4">
                  <span className="text-4xl sm:text-6xl md:text-7xl font-extralight text-foreground tracking-tight">
                    <AnimatedNumber value={stat.value} suffix={stat.suffix} isInView={isInView} />
                  </span>
                </div>
                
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