import { motion } from "framer-motion";
import { Projects } from "@/components/Projects";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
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
      
      {/* Subtle vertical lines */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, hsl(var(--foreground)) 0px, hsl(var(--foreground)) 1px, transparent 1px, transparent 60px)`,
          backgroundSize: '60px 100%'
        }}
      />
      
      <Navigation />
      
      <motion.main 
        className="container mx-auto px-4 pt-28 sm:pt-36 pb-16 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Projects />
      </motion.main>
      
      <Footer />
    </div>
  );
};

export default ProjectsPage;
