import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Terminal, Search, Bug } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { WorkExperience } from "@/components/WorkExperience";
import { OpenToOpportunities } from "@/components/OpenToOpportunities";
import { SectionHeader } from "@/components/SectionHeader";
import { SelectedWork } from "@/components/SelectedWork";
import { SEOHead } from "@/components/SEOHead";

const Index = () => {
  const servicesRef = useRef(null);
  const isServicesInView = useInView(servicesRef, { once: true, amount: 0.2 });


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
      <SEOHead
        title="Sujal Lamichhane | SOC Analyst & Detection Engineering"
        description="SOC Analyst in Nepal focused on detection engineering, incident response, and threat hunting across SIEM, EDR, network, and Microsoft 365 environments."
        canonicalPath="/"
      />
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
                <SectionHeader
                  kicker="capabilities"
                  title={
                    <>
                      what i <span className="font-serif italic font-normal">do</span>
                      <span className="text-accent">.</span>
                    </>
                  }
                />

                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  {services.map((service, index) => {
                    const Icon = service.icon;
                    const num = String(index + 1).padStart(2, "0");
                    return (
                      <motion.div
                        key={service.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index, duration: 0.5 }}
                        className="group relative overflow-hidden rounded-[1.25rem] border border-foreground/10 bg-card/70 p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-card-hover sm:p-8"
                      >
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="mb-8 flex items-start justify-between gap-6">
                          <span className="text-[0.68rem] font-mono uppercase tracking-[0.26em] text-muted-foreground">
                            {num} / service
                          </span>
                          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/10 bg-accent-soft/60 text-foreground/70 transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent">
                            <Icon className="h-4 w-4" strokeWidth={1.5} />
                          </span>
                        </div>
                        <h3 className="mb-3 font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                          {service.title}
                        </h3>
                        <p className="max-w-md text-sm leading-[1.75] text-muted-foreground sm:text-[0.95rem]">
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
        <SelectedWork />

        <WorkExperience />
        <OpenToOpportunities />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
