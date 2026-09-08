import { Tools } from "@/components/Tools";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SEOBreadcrumb } from "@/components/SEOBreadcrumb";
import { SEOHead } from "@/components/SEOHead";

const ToolsPage = () => {
  const toolsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Cybersecurity Tools Used by Sujal Lamichhane",
    "description": "Professional security tools and technologies used for penetration testing, threat detection, and security operations",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Wazuh SIEM" },
      { "@type": "ListItem", "position": 2, "name": "PfSense Firewall" },
      { "@type": "ListItem", "position": 3, "name": "Metasploit Framework" },
      { "@type": "ListItem", "position": 4, "name": "Burp Suite" },
      { "@type": "ListItem", "position": 5, "name": "Wireshark" },
      { "@type": "ListItem", "position": 6, "name": "Nmap" },
      { "@type": "ListItem", "position": 7, "name": "Kali Linux" }
    ]
  };

  return (
    <div className="case-ground min-h-screen relative">
      <SEOHead
        title="Security Tools | Sujal Lamichhane (CEH) - Cybersecurity Arsenal"
        description="Explore the professional cybersecurity tools and technologies used by Sujal Lamichhane including Wazuh, PfSense, Metasploit, Burp Suite, and more."
        canonicalPath="/tools"
        jsonLd={toolsJsonLd}
      />

      <Navigation />

      <main className="responsive-container pt-28 pb-16 relative z-10">
        <h1 className="sr-only">Tools</h1>
        <SEOBreadcrumb />
        <Tools />
      </main>

      <Footer />
    </div>
  );
};

export default ToolsPage;
