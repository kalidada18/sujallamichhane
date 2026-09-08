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
        "name": "Certified Ethical Hacker",
        "recognizedBy": {
          "@type": "Organization",
          "name": "EC-Council"
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Education & Certifications | Sujal Lamichhane (CEH)"
        description="Educational background and professional certifications of Sujal Lamichhane including Certified Ethical Hacker from EC-Council."
        canonicalPath="/education"
        jsonLd={educationJsonLd}
      />

      <Navigation />

      <main className="pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <SEOBreadcrumb />
          <div className="mt-6 space-y-24">
            <Education />
            <Certifications />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default EducationPage;
