import { motion } from "framer-motion";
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
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEOHead
        title="Security Tools | Sujal Lamichhane (CEH) - Cybersecurity Arsenal"
        description="Explore the professional cybersecurity tools and technologies used by Sujal Lamichhane including Wazuh, PfSense, Metasploit, Burp Suite, and more."
        canonicalPath="/tools"
        jsonLd={toolsJsonLd}
      />
      
      {/* Background elements */}
      <div className="absolute inset-0 dotted-grid-bg opacity-50" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <Navigation />
      <motion.div 
        className="container mx-auto px-4 pt-28 pb-16 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <SEOBreadcrumb />
        <Tools />
      </motion.div>
      <Footer />
    </div>
  );
};

export default ToolsPage;
