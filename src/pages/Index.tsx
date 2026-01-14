import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Shield, Server, Network, Lock, Eye, Terminal, Database, Layers } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import NightSkyBackground from "@/components/NightSkyBackground";
import { StatsSection } from "@/components/StatsSection";
import { Testimonials } from "@/components/Testimonials";
import { WorkExperience } from "@/components/WorkExperience";

const Index = () => {
  const sectionRef = useRef(null);
  const isSectionInView = useInView(sectionRef, { once: true, amount: 0.1 });

  useEffect(() => {
    document.title = "Sujal Lamichhane | Certified Ethical Hacker (CEH) | Cybersecurity Expert";
  }, []);

  const projects = [
    {
      title: "Unified SOC Framework",
      subtitle: "Enterprise Security Operations Center",
      description: "Built a comprehensive SOC framework integrating multiple security tools for unified threat detection, automated response, and case management.",
      image: "/sujal-uploads/825bd8db-f219-487d-945f-2e51366486f1.png",
      features: [
        "Automated threat intel enrichment via VirusTotal, AlienVault & AbuseIPDB",
        "Python-based logic analysis with automated IP blocking",
        "TheHive case management & Discord notifications",
        "60% reduction in manual incident handling"
      ],
      techStack: [
        { name: "pfSense", icon: Network },
        { name: "Suricata", icon: Eye },
        { name: "Wazuh", icon: Shield },
        { name: "Shuffle SOAR", icon: Layers },
        { name: "OpenEDR", icon: Lock }
      ],
      tags: [
        { label: "Open Source", icon: Shield },
        { label: "60% Reduced Manual Handling", highlight: true }
      ],
      link: "/projects"
    },
    {
      title: "Multi-Layer SIEM Integration",
      subtitle: "Real-time Security Monitoring",
      description: "Developed a comprehensive security monitoring solution with centralized log management, real-time threat detection, and automated alerting system.",
      image: "/sujal-uploads/048953bd-e005-4292-8ffc-47f1ed16f3f0.png",
      features: [
        "Centralized log collection from multiple sources",
        "Real-time threat detection with custom rules",
        "Automated alerting and escalation workflows",
        "Dashboard visualization for security metrics"
      ],
      techStack: [
        { name: "SIEM", icon: Server },
        { name: "Log Analysis", icon: Database },
        { name: "IDS/IPS", icon: Shield },
        { name: "Automation", icon: Terminal }
      ],
      tags: [
        { label: "Open Source", icon: Shield },
        { label: "Real-time Monitoring", highlight: true }
      ],
      link: "/projects"
    }
  ];

  return (
    <div className="min-h-screen bg-background relative">
      <NightSkyBackground />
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
                
                <div className="space-y-8 sm:space-y-12 max-w-6xl mx-auto">
                  {projects.map((project, index) => (
                    <motion.article
                      key={project.title}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 * index + 0.4, duration: 0.7, ease: "easeOut" }}
                      className="group"
                    >
                      <Link to={project.link} aria-label={`View ${project.title} project`}>
                        <div className="relative bg-card rounded-2xl sm:rounded-3xl overflow-hidden border border-border card-hover">
                          {/* Project Image */}
                          <div className="relative h-48 sm:h-64 md:h-80 overflow-hidden">
                            <img 
                              src={project.image} 
                              alt={project.title}
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                            
                            {/* Floating Tags */}
                            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                              {project.tags.map((tag, tagIndex) => (
                                <span
                                  key={tagIndex}
                                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md ${
                                    tag.highlight 
                                      ? 'bg-primary/80 text-primary-foreground' 
                                      : 'bg-background/80 text-foreground border border-border'
                                  }`}
                                >
                                  {tag.icon && <tag.icon className="h-3 w-3" aria-hidden="true" />}
                                  {tag.label}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          {/* Project Content */}
                          <div className="p-6 sm:p-8 md:p-10">
                            {/* Title & Subtitle */}
                            <div className="mb-4">
                              <p className="text-xs sm:text-sm font-medium text-primary mb-1">{project.subtitle}</p>
                              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                                {project.title}
                              </h3>
                            </div>
                            
                            {/* Description */}
                            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                              {project.description}
                            </p>
                            
                            {/* Features List */}
                            <div className="mb-6">
                              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">Key Features</h4>
                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {project.features.map((feature, featureIndex) => (
                                  <li key={featureIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                                    <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            {/* Tech Stack */}
                            <div className="mb-6">
                              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">Tech Stack</h4>
                              <div className="flex flex-wrap gap-2">
                                {project.techStack.map((tech, techIndex) => (
                                  <span
                                    key={techIndex}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted text-foreground text-xs font-medium border border-border"
                                  >
                                    <tech.icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                                    {tech.name}
                                  </span>
                                ))}
                              </div>
                            </div>
                            
                            {/* View Project Link */}
                            <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all text-sm sm:text-base">
                              <span>View Project Details</span>
                              <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
                            </div>
                          </div>
                        </div>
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
        <Testimonials />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
