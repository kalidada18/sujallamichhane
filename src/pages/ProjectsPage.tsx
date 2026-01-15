import { motion } from "framer-motion";
import { Projects } from "@/components/Projects";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SEOBreadcrumb } from "@/components/SEOBreadcrumb";
import { SEOHead } from "@/components/SEOHead";

const ProjectsPage = () => {
  const projectsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Cybersecurity Projects by Sujal Lamichhane",
    "description": "Professional cybersecurity projects including SOC frameworks, SIEM integration, and security operations",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Unified SOC Framework Integration",
        "description": "Comprehensive security operations center framework with SIEM, EDR, and threat intelligence integration"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Multi-layer Security Integration with SIEM",
        "description": "Enterprise security architecture with Wazuh SIEM, PfSense firewall, and real-time threat monitoring"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEOHead
        title="Projects | Sujal Lamichhane (CEH) - Cybersecurity Portfolio"
        description="Explore cybersecurity projects by Sujal Lamichhane including SOC frameworks, SIEM integration, penetration testing, and security operations implementations."
        canonicalPath="/projects"
        jsonLd={projectsJsonLd}
      />
      
      {/* Background elements */}
      <div className="absolute inset-0 dotted-grid-bg opacity-50" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <Navigation />
      
      <motion.main 
        className="container mx-auto px-4 pt-28 pb-16 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <SEOBreadcrumb />
        <Projects />
      </motion.main>
      
      <Footer />
    </div>
  );
};

export default ProjectsPage;
