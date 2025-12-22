import { motion } from "framer-motion";
import { Projects } from "@/components/Projects";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import NightSkyBackground from "@/components/NightSkyBackground";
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
    <div className="min-h-screen bg-background dotted-grid-bg relative">
      <SEOHead
        title="Projects | Sujal Lamichhane (CEH) - Cybersecurity Portfolio"
        description="Explore cybersecurity projects by Sujal Lamichhane including SOC frameworks, SIEM integration, penetration testing, and security operations implementations."
        canonicalPath="/projects"
        jsonLd={projectsJsonLd}
      />
      <NightSkyBackground />
      <Navigation />
      <motion.div 
        className="container mx-auto px-4 pt-28 pb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <SEOBreadcrumb />
        <Projects />
      </motion.div>
      <Footer />
    </div>
  );
};

export default ProjectsPage;
