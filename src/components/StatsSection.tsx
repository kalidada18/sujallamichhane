import { motion } from "framer-motion";
import { Award, FolderKanban, Briefcase } from "lucide-react";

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
  return (
    <section className="py-16 sm:py-20 bg-muted/30">
      <div className="responsive-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="text-4xl sm:text-5xl font-bold text-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-medium text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
