import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BentoGrid } from "@/components/BentoGrid";
import { SEOHead } from "@/components/SEOHead";

const Index = () => {
  useEffect(() => {
    document.title = "Sujal Lamichhane | Certified Ethical Hacker (CEH) | Cybersecurity Expert";
  }, []);

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Sujal Lamichhane",
    "url": "https://sujalamichhane.com.np",
    "jobTitle": "Cybersecurity Professional",
    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Professional Certification",
      "name": "Certified Ethical Hacker (CEH) v13"
    }
  };

  return (
    <div className="min-h-screen bg-background relative">
      <SEOHead
        title="Sujal Lamichhane | Certified Ethical Hacker (CEH) | Cybersecurity Expert"
        description="Portfolio of Sujal Lamichhane – Certified Ethical Hacker specializing in offensive security, defensive security, SIEM, and network security."
        canonicalPath="/"
        jsonLd={homeJsonLd}
      />
      <Navigation />
      <main className="pt-20 sm:pt-24">
        <BentoGrid />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
