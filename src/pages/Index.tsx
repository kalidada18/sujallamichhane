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
        
        {/* Services */}
        <section ref={servicesRef} className="py-24 sm:py-32 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
            {isServicesInView && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-14 sm:mb-20 flex items-end justify-between gap-6 border-b border-foreground/10 pb-6">
                  <div>
                    <p className="text-[0.62rem] font-mono uppercase tracking-[0.3em] text-muted-foreground/70 mb-4">
                      § 01 — practice
                    </p>
                    <h2 className="font-display font-semibold lowercase tracking-[-0.03em] text-3xl sm:text-4xl md:text-5xl text-foreground">
                      what i <span className="font-serif italic font-normal">do</span>
                      <span className="text-accent">.</span>
                    </h2>
                  </div>
                  <span className="hidden sm:inline text-[0.62rem] font-mono uppercase tracking-[0.28em] text-muted-foreground/60">
                    04 disciplines
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 divide-foreground/10 sm:[&>*:nth-child(even)]:border-l sm:[&>*]:border-foreground/10">
                  {services.map((service, index) => {
                    const Icon = service.icon;
                    const num = String(index + 1).padStart(2, "0");
                    return (
                      <motion.div
                        key={service.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index, duration: 0.5 }}
                        className="group relative p-7 sm:p-10 transition-colors duration-500 hover:bg-foreground/[0.015]"
                      >
                        <div className="flex items-start justify-between mb-8">
                          <span className="text-[0.62rem] font-mono uppercase tracking-[0.3em] text-muted-foreground/60">
                            {num} / service
                          </span>
                          <Icon className="h-4 w-4 text-muted-foreground/60 transition-colors group-hover:text-accent" strokeWidth={1.5} />
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground mb-3">
                          {service.title}
                        </h3>
                        <p className="text-sm sm:text-[0.92rem] text-muted-foreground leading-[1.7] max-w-md">
                          {service.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* Selected Work */}
        <section id="my-work" ref={workRef} className="py-24 sm:py-32 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
            {isWorkInView && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-12 sm:mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-foreground/10 pb-6">
                  <div>
                    <p className="text-[0.62rem] font-mono uppercase tracking-[0.3em] text-muted-foreground/70 mb-4">
                      § 02 — selected work
                    </p>
                    <h2 className="font-display font-semibold lowercase tracking-[-0.03em] text-3xl sm:text-4xl md:text-5xl text-foreground">
                      recent <span className="font-serif italic font-normal">projects</span>
                      <span className="text-accent">.</span>
                    </h2>
                  </div>
                  <Link
                    to="/projects"
                    className="group inline-flex items-center gap-2 text-[0.7rem] font-mono uppercase tracking-[0.24em] text-muted-foreground hover:text-accent transition-colors"
                  >
                    Full archive
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>

                <ul className="divide-y divide-foreground/10">
                  {projects.map((project, index) => {
                    const num = String(index + 1).padStart(2, "0");
                    return (
                      <motion.li
                        key={project.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index, duration: 0.5 }}
                      >
                        <Link to={project.link} aria-label={`View ${project.title}`}>
                          <article className="group grid grid-cols-12 items-center gap-4 py-7 sm:py-9 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-sm transition-colors duration-500 hover:bg-foreground/[0.02]">
                            <span className="col-span-2 sm:col-span-1 text-[0.7rem] font-mono uppercase tracking-[0.24em] text-muted-foreground/60 group-hover:text-accent transition-colors">
                              {num}
                            </span>
                            <div className="col-span-10 sm:col-span-7">
                              <p className="text-[0.65rem] font-mono uppercase tracking-[0.24em] text-muted-foreground/70 mb-1.5">
                                {project.subtitle}
                              </p>
                              <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
                                {project.title}
                              </h3>
                            </div>
                            <div className="hidden sm:flex col-span-3 items-center gap-3 flex-wrap">
                              {project.tags.map((tag) => (
                                <span key={tag} className="text-[0.62rem] font-mono uppercase tracking-[0.22em] text-muted-foreground/70">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="col-span-12 sm:col-span-1 flex sm:justify-end">
                              <ArrowUpRight className="h-4 w-4 text-muted-foreground/60 transition-all duration-300 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                            </div>
                          </article>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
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
