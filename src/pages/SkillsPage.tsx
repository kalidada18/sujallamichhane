import { motion } from "framer-motion";
import { Skills } from "@/components/Skills";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import NightSkyBackground from "@/components/NightSkyBackground";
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
    <div className="min-h-screen bg-background dotted-grid-bg relative">
      <SEOHead
        title="Skills | Sujal Lamichhane (CEH) - Cybersecurity Expertise"
        description="Technical cybersecurity skills of Sujal Lamichhane including penetration testing, vulnerability assessment, SIEM, incident response, and network security."
        canonicalPath="/skills"
        jsonLd={skillsJsonLd}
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
        <Skills />
      </motion.div>
      <Footer />
    </div>
  );
};

export default SkillsPage;
