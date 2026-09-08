import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Shield, Terminal, Search, Bug } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { WorkExperience } from "@/components/WorkExperience";
import { OpenToOpportunities } from "@/components/OpenToOpportunities";
import { ExhibitHeading } from "@/components/dossier";

const Index = () => {
  const servicesRef = useRef(null);
  const workRef = useRef(null);
  const servicesInView = useInView(servicesRef, { once: true, amount: 0.15 });
  const workInView = useInView(workRef, { once: true, amount: 0.1 });
  const reduce = useReducedMotion();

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
      id: "EV-01",
      icon: Shield,
      title: "Penetration Testing",
      description: "Identify vulnerabilities in your infrastructure before attackers do. Web apps, networks, and cloud environments.",
    },
    {
      id: "EV-02",
      icon: Search,
      title: "Security Assessment",
      description: "Comprehensive security audits with actionable remediation strategies aligned to industry frameworks.",
    },
    {
      id: "EV-03",
      icon: Terminal,
      title: "SOC Operations",
      description: "24/7 security monitoring, incident detection, and response using enterprise SIEM and SOAR platforms.",
    },
    {
      id: "EV-04",
      icon: Bug,
      title: "Vulnerability Management",
      description: "Systematic identification, classification, and remediation of security vulnerabilities across your stack.",
    },
  ];

  return (
    <div className="min-h-screen bg-background case-ground relative">
      <Navigation />

      <main>
        <Hero />

        {/* Services — exhibit table */}
        <section ref={servicesRef} className="py-24 sm:py-32 relative">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
            <ExhibitHeading
              tab="Capacity"
              evidenceId="EX-01-CAPACITY"
              title="what i do."
              italicWord="do"
            />

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={servicesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="case-sheet divide-y divide-border"
            >
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.id}
                    className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline px-5 sm:px-8 py-7 sm:py-8 transition-colors hover:bg-accent/5"
                  >
                    <div className="md:col-span-1 flex md:block items-center gap-3">
                      <Icon
                        className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="md:col-span-2 order-last md:order-none">
                      <span className="evidence-id">{service.id}</span>
                    </div>
                    <h3 className="md:col-span-4 font-display text-lg sm:text-xl font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
                      {service.title}
                    </h3>
                    <p className="md:col-span-5 text-sm text-muted-foreground leading-[1.7] max-w-xl">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Evidence log — recent projects */}
        <section id="my-work" ref={workRef} className="py-24 sm:py-32 relative">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
            <div className="flex items-end justify-between gap-6">
              <div className="flex-1 min-w-0">
                <ExhibitHeading
                  tab="Exhibits"
                  evidenceId="EX-02-EVIDENCE-LOG"
                  title="recent projects."
                  italicWord="projects"
                />
              </div>
              <Link
                to="/projects"
                className="group hidden sm:inline-flex items-center gap-2 shrink-0 mb-12 text-[0.7rem] font-mono uppercase tracking-[0.24em] text-muted-foreground hover:text-accent transition-colors"
              >
                Full archive
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              </Link>
            </div>

            <motion.ul
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={workInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              {projects.map((project, index) => {
                const num = String(index + 1).padStart(2, "0");
                return (
                  <li key={project.title} className="file-rule">
                    <Link
                      to={project.link}
                      aria-label={`View ${project.title}`}
                      className="group grid grid-cols-12 items-center gap-3 sm:gap-4 px-2 sm:px-4 py-7 sm:py-9 -mx-2 sm:-mx-4 transition-colors hover:bg-accent/5"
                    >
                      <span className="col-span-2 sm:col-span-1 text-[0.7rem] font-mono uppercase tracking-[0.24em] text-muted-foreground group-hover:text-accent transition-colors">
                        {num}
                      </span>
                      <div className="col-span-10 sm:col-span-7 min-w-0">
                        <p className="text-[0.65rem] font-mono uppercase tracking-[0.24em] text-muted-foreground mb-1.5">
                          {project.subtitle}
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
                          {project.title}
                        </h3>
                      </div>
                      <div className="hidden sm:flex col-span-3 items-center gap-3 flex-wrap">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[0.62rem] font-mono uppercase tracking-[0.22em] text-muted-foreground group-hover:text-accent transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="col-span-12 sm:col-span-1 flex sm:justify-end">
                        <ArrowUpRight
                          className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  </li>
                );
              })}
              <li className="file-rule" aria-hidden="true" />
            </motion.ul>

            <Link
              to="/projects"
              className="group sm:hidden mt-8 inline-flex items-center gap-2 text-[0.7rem] font-mono uppercase tracking-[0.24em] text-muted-foreground hover:text-accent transition-colors"
            >
              Full archive
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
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
