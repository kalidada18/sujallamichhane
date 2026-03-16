import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { WorkExperience } from "@/components/WorkExperience";
import { OpenToOpportunities } from "@/components/OpenToOpportunities";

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
          className="py-20 sm:py-28 md:py-36 bg-background relative"
          aria-labelledby="my-work-heading"
        >
          {/* Subtle vertical lines */}
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `repeating-linear-gradient(90deg, hsl(var(--foreground)) 0px, hsl(var(--foreground)) 1px, transparent 1px, transparent 60px)`,
              backgroundSize: '60px 100%'
            }}
          />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {isSectionInView && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="mb-16 sm:mb-20"
                >
                  <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight lowercase mb-4">
                    selected work<span className="text-accent">.</span>
                  </h2>
                  <p className="text-muted-foreground text-base sm:text-lg max-w-xl">
                    Open-source security solutions to protect, detect, and respond to modern cyber threats.
                  </p>
                </motion.div>
                
                <div className="space-y-4 sm:space-y-6">
                  {projects.map((project, index) => (
                    <motion.article
                      key={project.title}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 * index, duration: 0.5 }}
                      className="group"
                    >
                      <Link to={project.link} aria-label={`View ${project.title} project`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-8 sm:py-10 border-t border-border transition-all duration-300 group-hover:pl-4">
                          <div className="flex-1">
                            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">{project.subtitle}</p>
                            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground group-hover:text-accent transition-colors duration-200">
                              {project.title}
                            </h3>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border"
                              >
                                {tag}
                              </span>
                            ))}
                            <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200" aria-hidden="true" />
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </div>
                
                {/* View All */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="mt-12 sm:mt-16"
                >
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors duration-200 group/link"
                    aria-label="View all projects"
                  >
                    View All Projects
                    <ArrowUpRight className="h-4 w-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" aria-hidden="true" />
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
