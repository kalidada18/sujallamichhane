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
    <div className="case-ground min-h-screen relative">
      <SEOHead
        title="Projects | Sujal Lamichhane (CEH) - Cybersecurity Portfolio"
        description="Explore cybersecurity projects by Sujal Lamichhane including SOC frameworks, SIEM integration, penetration testing, and security operations implementations."
        canonicalPath="/projects"
        jsonLd={projectsJsonLd}
      />

      <Navigation />

      <main className="responsive-container pt-28 sm:pt-32 pb-16 relative z-10 lg:pl-24 xl:pl-10">
        <h1 className="sr-only">Projects</h1>
        <Projects />
      </main>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
