import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { WorkExperience } from "@/components/WorkExperience";
import { OpenToOpportunities } from "@/components/OpenToOpportunities";
import { ScrollReveal, StaggerReveal } from "@/components/ui/scroll-reveal";

const Index = () => {
  const sectionRef = useRef(null);
  const isSectionInView = useInView(sectionRef, { once: true, amount: 0.1 });

  useEffect(() => {
    document.title = "Sujal Lamichhane | Certified Ethical Hacker (CEH) | Cybersecurity Expert";
  }, []);

  const projects = [
    {
      title: "Unified SOC Framework",
      subtitle: "Security Operations Center",
      description: "Unified SOC framework with pfSense, Suricata, Wazuh, Shuffle SOAR, and OpenEDR Cloud. Automated threat intel enrichment with Python logic and Discord notifications.",
      tags: ["Open Source", "Automation"],
      link: "/projects"
    },
    {
      title: "Multi-Layer Security",
      subtitle: "SIEM Integration",
      description: "Enterprise security architecture with Wazuh SIEM, pfSense firewall, Suricata IDS/IPS, and real-time event correlation for comprehensive threat monitoring.",
      tags: ["Open Source", "Real-time"],
      link: "/projects"
    }
  ];

  return (
    <div className="min-h-screen bg-background relative">
      <Navigation />
      
      <main>
        <Hero />
        
        {/* Featured Work Section */}
        <section 
          id="my-work" 
          ref={sectionRef} 
          className="py-16 sm:py-24 md:py-32 bg-background"
          aria-labelledby="my-work-heading"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {isSectionInView && (
              <>
                <ScrollReveal direction="up" duration={0.6}>
                  <p className="text-muted-foreground text-center text-base sm:text-lg mb-12 sm:mb-16 max-w-2xl mx-auto">
                    Building open-source security solutions to protect, detect, and respond to modern cyber threats.
                  </p>
                </ScrollReveal>
                
                <StaggerReveal staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  {projects.map((project) => (
                    <article key={project.title} className="group">
                      <Link to={project.link} aria-label={`View ${project.title} project`}>
                        <div className="h-full bg-card border border-border rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:border-foreground/20 hover:shadow-lg hover:-translate-y-1">
                          {/* Subtitle */}
                          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">{project.subtitle}</p>
                          
                          {/* Title */}
                          <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors duration-200">
                            {project.title}
                          </h3>
                          
                          {/* Description */}
                          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                            {project.description}
                          </p>
                          
                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          
                          {/* View link */}
                          <div className="flex items-center gap-1.5 text-sm font-medium text-foreground group-hover:text-accent group-hover:gap-2.5 transition-all duration-200">
                            <span>View Project</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </div>
                        </div>
                      </Link>
                    </article>
                  ))}
                </StaggerReveal>
                
                {/* View All */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="text-center mt-10 sm:mt-14"
                >
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-border text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-all duration-200"
                    aria-label="View all projects"
                  >
                    View All Projects
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
