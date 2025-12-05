
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Shield, Briefcase } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";

const Index = () => {
  const sectionRef = useRef(null);
  const isSectionInView = useInView(sectionRef, { once: true, amount: 0.1 });

  useEffect(() => {
    document.title = "Sujal Lamichhane | Cybersecurity Expert";
  }, []);

  const projects = [
    {
      title: "Unified SOC Framework",
      description: "Designed and implemented a Security Operations Center framework integrating pfSense, Suricata, Wazuh SIEM, and Shuffle SOAR for automated threat detection and response.",
      tags: [
        { label: "Enterprise", icon: Briefcase },
        { label: "60% Reduced Manual Handling", highlight: true }
      ],
      link: "/projects"
    },
    {
      title: "Multi-Layer Security Integration",
      description: "Developed a comprehensive security solution with SIEM integration, featuring real-time log analysis, automated alerting, and incident response workflows.",
      tags: [
        { label: "Open Source", icon: Shield },
        { label: "Real-time Monitoring", highlight: true }
      ],
      link: "/projects"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero />
      
      <section id="my-work" ref={sectionRef} className="relative py-20 sm:py-28 md:py-36 bg-background overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {isSectionInView && (
            <>
              <motion.div 
                className="text-center mb-16 sm:mb-20"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <motion.h2 
                  className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  My Work
                </motion.h2>
              </motion.div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 * index + 0.4, duration: 0.7, ease: "easeOut" }}
                    className="group"
                  >
                    <Link to={project.link}>
                      <div className="relative bg-card rounded-3xl p-8 sm:p-10 h-full border border-border hover:border-border/80 hover:shadow-xl transition-all duration-500">
                        {/* Project Title */}
                        <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 group-hover:text-foreground/80 transition-colors">
                          {project.title}
                        </h3>
                        
                        {/* Project Description */}
                        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8">
                          {project.description}
                        </p>
                        
                        {/* Tags */}
                        <div className="flex flex-wrap gap-3 mb-8">
                          {project.tags.map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${
                                tag.highlight 
                                  ? 'bg-primary/10 text-primary border-primary/20' 
                                  : 'bg-muted text-foreground border-border'
                              }`}
                            >
                              {tag.icon && <tag.icon className="h-4 w-4" />}
                              {tag.label}
                            </span>
                          ))}
                        </div>
                        
                        {/* View Project Link */}
                        <div className="flex items-center gap-2 text-foreground font-medium group-hover:gap-3 transition-all">
                          <span>View Project</span>
                          <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
              
              {/* View All Work Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="text-center mt-16"
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-medium hover:bg-muted transition-all duration-300"
                >
                  View All Projects
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
