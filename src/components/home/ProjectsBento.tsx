import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";

const projects = [
  {
    title: "Unified SOC Framework",
    description: "Integrated security operations with pfSense, Suricata, Wazuh, and automated threat response via Shuffle SOAR.",
    stats: ["60% faster response", "Automated blocking", "Real-time alerts"],
    featured: true
  },
  {
    title: "SIEM Integration",
    description: "Comprehensive log analysis with real-time monitoring and automated alerting system.",
    stats: ["24/7 monitoring", "Multi-source logs", "Threat detection"],
    featured: false
  }
];

export const ProjectsBento = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="text-sm text-accent font-medium">Selected Work</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2">Featured Projects</h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`group relative bg-card/80 backdrop-blur-sm border border-border rounded-3xl p-6 sm:p-8 hover:border-accent/30 transition-all ${
                project.featured ? 'lg:row-span-1' : ''
              }`}
            >
              <Link to="/projects" className="block">
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-5">
                  {project.featured ? (
                    <Shield className="h-6 w-6 text-accent" />
                  ) : (
                    <Zap className="h-6 w-6 text-accent" />
                  )}
                </div>

                {/* Content */}
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-accent/90 transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-5 line-clamp-2">
                  {project.description}
                </p>

                {/* Stats */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.stats.map((stat, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-xs font-medium rounded-full bg-muted/50 text-foreground border border-border"
                    >
                      {stat}
                    </span>
                  ))}
                </div>

                {/* View link */}
                <div className="flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                  <span>View project</span>
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-medium hover:bg-muted transition-all"
          >
            View all projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsBento;
