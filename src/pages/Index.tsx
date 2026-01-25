import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Shield } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { StatsSection } from "@/components/StatsSection";
import { WorkExperience } from "@/components/WorkExperience";
import { OpenToOpportunities } from "@/components/OpenToOpportunities";
import { TiltCard } from "@/components/ui/tilt-card";

const Index = () => {
  const sectionRef = useRef(null);
  const isSectionInView = useInView(sectionRef, { once: true, amount: 0.1 });

  useEffect(() => {
    document.title = "Sujal Lamichhane | Certified Ethical Hacker (CEH) | Cybersecurity Expert";
  }, []);

  const projects = [
    {
      title: "Unified SOC Framework",
      description: "Unified SOC framework with pfSense, Suricata, Wazuh, Shuffle SOAR, and OpenEDR Cloud endpoint protection. Automated threat intel enrichment via VirusTotal, AlienVault, and AbuseIPDB with Python logic analysis, automated IP blocking, TheHive case management, and Discord notifications.",
      tags: [
        { label: "Open Source", icon: Shield },
        { label: "60% Reduced Manual Handling", highlight: true }
      ],
      link: "/projects"
    },
    {
      title: "Multi-Layer Security Integration",
      description: "Developed a comprehensive security solution with SIEM integration, featuring real-time log analysis and automated alerting.",
      tags: [
        { label: "Open Source", icon: Shield },
        { label: "Real-time Monitoring", highlight: true }
      ],
      link: "/projects"
    }
  ];

  return (
    <div className="min-h-screen bg-background relative">
      {/* Stars and meteors removed - using parallax hero background instead */}
      <Navigation />
      
      <main>
        <Hero />
        <StatsSection />
        
        <section 
          id="my-work" 
          ref={sectionRef} 
          className="relative section-padding bg-background overflow-hidden"
          aria-labelledby="my-work-heading"
        >
          <div className="responsive-container relative z-10">
            {isSectionInView && (
              <>
                <motion.div 
                  className="text-center mb-12 sm:mb-16 md:mb-20"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                >
                  <motion.h2 
                    id="my-work-heading"
                    className="heading-lg text-foreground"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    My Work
                  </motion.h2>
                </motion.div>
                
                <div className="responsive-grid-2 max-w-5xl mx-auto">
                  {projects.map((project, index) => (
                    <motion.article
                      key={project.title}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 * index + 0.4, duration: 0.7, ease: "easeOut" }}
                      className="group"
                    >
                      <Link to={project.link} aria-label={`View ${project.title} project`}>
                        <TiltCard
                          tiltMaxX={12}
                          tiltMaxY={12}
                          scale={1.02}
                          glareEnable={true}
                          glareMaxOpacity={0.2}
                          className="h-full"
                        >
                          <div className="relative glass-card-enhanced h-full overflow-hidden">
                            {/* Subtle gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                            
                            {/* Project Title */}
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:text-gradient transition-all duration-300 relative z-10">
                              {project.title}
                            </h3>
                            
                            {/* Project Description */}
                            <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 relative z-10">
                              {project.description}
                            </p>
                            
                            {/* Tags with enhanced styling */}
                            <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8 relative z-10">
                              {project.tags.map((tag, tagIndex) => (
                                <span
                                  key={tagIndex}
                                  className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium border backdrop-blur-sm transition-all duration-300 ${
                                    tag.highlight 
                                      ? 'bg-accent/10 text-accent border-accent/30 hover:bg-accent/20' 
                                      : 'bg-muted/60 text-foreground/80 border-border hover:border-foreground/20'
                                  }`}
                                >
                                  {tag.icon && <tag.icon className="h-3 w-3 sm:h-4 sm:w-4" aria-hidden="true" />}
                                  {tag.label}
                                </span>
                              ))}
                            </div>
                            
                            {/* View Project Link with enhanced arrow animation */}
                            <div className="flex items-center gap-2 text-foreground font-semibold group-hover:gap-3 transition-all duration-300 text-sm sm:text-base relative z-10">
                              <span className="group-hover:text-accent transition-colors duration-300">View Project</span>
                              <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent transition-all duration-300" aria-hidden="true" />
                            </div>
                          </div>
                        </TiltCard>
                      </Link>
                    </motion.article>
                  ))}
                </div>
                
                {/* View All Work Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="text-center mt-12 sm:mt-16"
                >
                  <Link
                    to="/projects"
                    className="btn-secondary"
                    aria-label="View all projects by Sujal Lamichhane"
                  >
                    View All Projects
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </motion.div>
              </>
            )}
          </div>
        </section>
        
        <WorkExperience />
        <OpenToOpportunities />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
