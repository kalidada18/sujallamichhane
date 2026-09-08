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
      "name": "Certified Ethical Hacker"
    }
  };

  return (
    <div className="case-ground min-h-screen relative">
      <SEOHead
        title="Skills | Sujal Lamichhane (CEH) - Cybersecurity Expertise"
        description="Technical cybersecurity skills of Sujal Lamichhane including penetration testing, vulnerability assessment, SIEM, incident response, and network security."
        canonicalPath="/skills"
        jsonLd={skillsJsonLd}
      />

      <Navigation />

      <main className="responsive-container pt-28 pb-16 relative z-10">
        <h1 className="sr-only">Skills</h1>
        <SEOBreadcrumb />
        <Skills />
      </main>

      <Footer />
    </div>
  );
};

export default SkillsPage;
