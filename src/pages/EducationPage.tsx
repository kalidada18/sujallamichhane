import { motion } from "framer-motion";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import NightSkyBackground from "@/components/NightSkyBackground";
import { SEOBreadcrumb } from "@/components/SEOBreadcrumb";
import { SEOHead } from "@/components/SEOHead";

const EducationPage = () => {
  const educationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://sujalamichhane.com.np/#person",
    "name": "Sujal Lamichhane",
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Tribhuvan University"
    },
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "Professional Certification",
        "name": "Certified Ethical Hacker (CEH) v13",
        "recognizedBy": {
          "@type": "Organization",
          "name": "EC-Council"
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background dotted-grid-bg relative">
      <SEOHead
        title="Education & Certifications | Sujal Lamichhane (CEH)"
        description="Educational background and professional certifications of Sujal Lamichhane including Certified Ethical Hacker (CEH) v13 from EC-Council."
        canonicalPath="/education"
        jsonLd={educationJsonLd}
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
        <div className="space-y-20">
          <Education />
          <Certifications />
        </div>
      </motion.div>
      <Footer />
    </div>
  );
};

export default EducationPage;
