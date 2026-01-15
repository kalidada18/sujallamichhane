import { motion } from "framer-motion";
import { Skills } from "@/components/Skills";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SEOBreadcrumb } from "@/components/SEOBreadcrumb";
import { SEOHead } from "@/components/SEOHead";

const SkillsPage = () => {
  const skillsJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://sujalamichhane.com.np/#person",
    "name": "Sujal Lamichhane",
    "knowsAbout": [
      "Penetration Testing",
      "Vulnerability Assessment",
      "Network Security",
      "SIEM Implementation",
      "Incident Response",
      "Threat Intelligence",
      "Digital Forensics",
      "Malware Analysis",
      "Security Operations Center",
      "Ethical Hacking",
      "Wazuh",
      "PfSense",
      "Wireshark",
      "Metasploit",
      "Burp Suite",
      "Nmap"
    ],
    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Professional Certification",
      "name": "Certified Ethical Hacker (CEH) v13"
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEOHead
        title="Skills | Sujal Lamichhane (CEH) - Cybersecurity Expertise"
        description="Technical cybersecurity skills of Sujal Lamichhane including penetration testing, vulnerability assessment, SIEM, incident response, and network security."
        canonicalPath="/skills"
        jsonLd={skillsJsonLd}
      />
      
      {/* Background elements */}
      <div className="absolute inset-0 dotted-grid-bg opacity-50" />
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <Navigation />
      <motion.div 
        className="container mx-auto px-4 pt-28 pb-16 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <SEOBreadcrumb />
        <Skills />
      </motion.div>
      <Footer />
    </div>
  );
};

export default SkillsPage;
