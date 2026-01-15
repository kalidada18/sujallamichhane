import { motion, useInView } from "framer-motion";
import { Award, FolderKanban, Briefcase, TrendingUp } from "lucide-react";
import { useRef } from "react";

const stats = [
  {
    icon: Briefcase,
    value: "3+",
    label: "Years Experience",
    sublabel: "In Cybersecurity",
    color: "accent"
  },
  {
    icon: Award,
    value: "3",
    label: "Certifications",
    sublabel: "Industry Recognized",
    color: "primary"
  },
  {
    icon: FolderKanban,
    value: "2",
    label: "Major Projects",
    sublabel: "Security Focused",
    color: "green-500"
  },
  {
    icon: TrendingUp,
    value: "60%",
    label: "Efficiency Gain",
    sublabel: "SOC Automation",
    color: "orange-500"
  }
];

export const StatsBento = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card/60 backdrop-blur-sm border border-border rounded-2xl p-5 sm:p-6 text-center group hover:border-border/80 transition-all"
            >
              <motion.div
                initial={{ scale: 0.5 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.2, type: "spring" }}
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center mx-auto mb-3`}
              >
                <stat.icon className={`h-5 w-5 sm:h-6 sm:w-6 text-${stat.color}`} />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: index * 0.1 + 0.3 }}
                className="text-3xl sm:text-4xl font-bold text-foreground mb-1"
              >
                {stat.value}
              </motion.div>
              
              <div className="text-sm font-medium text-foreground">{stat.label}</div>
              <div className="text-xs text-muted-foreground">{stat.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBento;
