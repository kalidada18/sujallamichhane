import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Shield, Terminal, Search, Bug } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { WorkExperience } from "@/components/WorkExperience";
import { OpenToOpportunities } from "@/components/OpenToOpportunities";

const Index = () => {
  const workRef = useRef(null);
  const servicesRef = useRef(null);
  const isWorkInView = useInView(workRef, { once: true, amount: 0.1 });
  const isServicesInView = useInView(servicesRef, { once: true, amount: 0.2 });

  useEffect(() => {
    document.title = "Sujal Lamichhane | Certified Ethical Hacker (CEH) | Cybersecurity Expert";
  }, []);

  const projects = [
    {
      title: "Unified SOC Framework",
      subtitle: "Security Operations Center",
      tags: ["Open Source", "Automation"],
      link: "/projects"
    },
    {
      title: "Multi-Layer Security",
      subtitle: "SIEM Integration",
      tags: ["Open Source", "Real-time"],
      link: "/projects"
    },
    {
      title: "Secure Network Monitoring",
      subtitle: "Zabbix + Sophos + Cisco",
      tags: ["Network Monitoring", "SNMPv3"],
      link: "/projects"
    }
  ];

  const services = [
    {
      icon: Shield,
      title: "Penetration Testing",
      description: "Identify vulnerabilities in your infrastructure before attackers do. Web apps, networks, and cloud environments.",
    },
    {
      icon: Search,
      title: "Security Assessment",
      description: "Comprehensive security audits with actionable remediation strategies aligned to industry frameworks.",
    },
    {
      icon: Terminal,
      title: "SOC Operations",
      description: "24/7 security monitoring, incident detection, and response using enterprise SIEM and SOAR platforms.",
    },
    {
      icon: Bug,
      title: "Vulnerability Management",
      description: "Systematic identification, classification, and remediation of security vulnerabilities across your stack.",
    },
  ];

  return (
    <div className="min-h-screen bg-background relative">
      <Navigation />
      
      <main>
        <Hero />
        
        {/* Services Section */}
        <section 
          ref={servicesRef}
          className="py-24 sm:py-32 relative"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {isServicesInView && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-14 sm:mb-20">
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-4"
                  >
                    What I Do
                  </motion.p>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight lowercase font-display">
                    security services<span className="text-accent">.</span>
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
                  {services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                      <motion.div
                        key={service.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 * index, duration: 0.5 }}
                        className="group relative rounded-2xl border border-foreground/[0.06] p-7 sm:p-8 transition-all duration-500 hover:border-accent/20 hover:-translate-y-1"
                        style={{
                          background: 'hsl(var(--card) / 0.35)',
                          backdropFilter: 'blur(24px) saturate(1.6)',
                          WebkitBackdropFilter: 'blur(24px) saturate(1.6)',
                          boxShadow: '0 4px 24px hsl(var(--foreground) / 0.03), inset 0 1px 0 hsl(var(--foreground) / 0.04)',
                        }}
                      >
                        {/* Hover accent line */}
                        <div className="absolute top-0 left-6 right-6 h-px bg-accent/0 group-hover:bg-accent/30 transition-all duration-500" />
                        
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/15 flex-shrink-0 transition-all duration-500 group-hover:border-accent/25 group-hover:scale-110" style={{ background: 'hsl(var(--accent) / 0.08)' }}>
                            <Icon className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-foreground mb-2.5 font-display">{service.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* Selected Work */}
        <section 
          id="my-work" 
          ref={workRef} 
          className="py-24 sm:py-32 relative"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {isWorkInView && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="glass-section p-8 sm:p-12"
              >
                <div className="mb-12 sm:mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-4">Portfolio</p>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight lowercase font-display">
                      projects<span className="text-accent">.</span>
                    </h2>
                  </div>
                  <Link
                    to="/projects"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors duration-300"
                  >
                    All Projects
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
                
                <div className="space-y-0">
                  {projects.map((project, index) => (
                    <motion.article
                      key={project.title}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 * index, duration: 0.5 }}
                    >
                      <Link to={project.link} aria-label={`View ${project.title} project`}>
                        <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-8 sm:py-10 border-t border-foreground/[0.06] transition-all duration-300 hover:bg-foreground/[0.02] px-4 -mx-4 rounded-xl">
                          <div className="flex-1">
                            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{project.subtitle}</p>
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground font-display transition-colors duration-300 group-hover:text-accent">
                              {project.title}
                            </h3>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            {project.tags.map((tag) => (
                              <span key={tag} className="glass-tag">{tag}</span>
                            ))}
                            <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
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
