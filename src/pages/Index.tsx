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
    document.title = "sujal lamichhane // cybersecurity operator";
  }, []);

  const projects = [
    {
      serial: "CASE_001",
      title: "unified soc framework",
      meta: "threat level: critical",
      arch: "architecture: soc framework",
      description: "pfSense + Suricata + Wazuh SIEM + Shuffle SOAR. automated threat intel enrichment. discord alerting.",
      tags: ["open-source", "automation"],
      link: "/projects",
      path: "~/projects/soc-framework"
    },
    {
      serial: "CASE_002",
      title: "multi-layer security",
      meta: "threat level: high",
      arch: "architecture: siem integration",
      description: "wazuh siem, pfsense firewall, suricata ids/ips. real-time event correlation. comprehensive threat monitoring.",
      tags: ["open-source", "real-time"],
      link: "/projects",
      path: "~/projects/siem-integration"
    },
    {
      serial: "CASE_003",
      title: "network monitoring",
      meta: "threat level: moderate",
      arch: "architecture: zabbix + sophos + cisco",
      description: "zabbix server monitoring via snmpv3. sophos firewall perimeter. cisco routing. real-time failure detection.",
      tags: ["network", "snmpv3"],
      link: "/projects",
      path: "~/projects/zabbix-monitoring"
    },
  ];

  return (
    <div className="min-h-screen bg-background relative">
      <Navigation />
      
      <main>
        <Hero />
        
        {/* Selected Work */}
        <section 
          id="my-work" 
          ref={sectionRef} 
          className="py-20 sm:py-28 md:py-36 bg-background relative"
          aria-labelledby="my-work-heading"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {isSectionInView && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="mb-16 sm:mb-20"
                >
                  <p className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground mb-3">
                    // case files
                  </p>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight lowercase font-mono mb-4">
                    selected work
                  </h2>
                  <p className="text-muted-foreground text-sm font-mono max-w-lg">
                    open-source security tools. built to detect, defend, and respond.
                  </p>
                </motion.div>
                
                {/* Staggered grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((project, index) => (
                    <motion.article
                      key={project.serial}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.5 }}
                      className={`group border border-border bg-card hover:bg-muted/50 transition-all duration-300 ${
                        index === 0 ? "md:col-span-2" : ""
                      }`}
                    >
                      <Link to={project.link} className="block p-6 sm:p-8">
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                            {project.serial}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-foreground lowercase font-mono mb-2 group-hover:text-accent transition-colors duration-200" style={{ color: "hsl(var(--foreground))" }}>
                          {project.title}
                        </h3>
                        
                        <p className="text-sm font-mono text-muted-foreground mb-4 leading-relaxed">
                          {project.description}
                        </p>

                        {/* Metadata */}
                        <div className="flex flex-wrap gap-x-6 gap-y-1 text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-4">
                          <span>{project.meta}</span>
                          <span>{project.arch}</span>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest border border-border text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Directory path */}
                        <span className="text-xs font-mono text-accent group-hover:underline">
                          {project.path}
                        </span>
                      </Link>
                    </motion.article>
                  ))}
                </div>
                
                {/* View All */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="mt-12"
                >
                  <Link
                    to="/projects"
                    className="cmd-button inline-flex"
                  >
                    ls ~/projects --all
                    <ArrowUpRight className="h-4 w-4" />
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
