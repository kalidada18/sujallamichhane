import { motion } from "framer-motion";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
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
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEOHead
        title="Education & Certifications | Sujal Lamichhane (CEH)"
        description="Educational background and professional certifications of Sujal Lamichhane including Certified Ethical Hacker (CEH) v13 from EC-Council."
        canonicalPath="/education"
        jsonLd={educationJsonLd}
      />
      
      {/* Background elements */}
      <div className="absolute inset-0 dotted-grid-bg opacity-50" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <Navigation />
      <motion.div 
        className="container mx-auto px-4 pt-28 pb-16 relative z-10"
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
