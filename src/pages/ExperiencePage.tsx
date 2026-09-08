import { useEffect } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { WorkExperience } from "@/components/WorkExperience";
import { SEOHead } from "@/components/SEOHead";

const ExperiencePage = () => {
  useEffect(() => {
    document.title = "Experience - Sujal Lamichhane | SOC Analyst";
  }, []);

  const experienceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@type": "Person",
      "name": "Sujal Lamichhane",
      "jobTitle": "SOC Analyst",
      "worksFor": {
        "@type": "Organization",
        "name": "CryptoGen Nepal",
      },
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Experience | Sujal Lamichhane - SOC Analyst"
        description="Professional experience of Sujal Lamichhane as a SOC Analyst at CryptoGen Nepal, covering SIEM operations, SOAR automation, and incident response."
        canonicalPath="/experience"
        jsonLd={experienceJsonLd}
      />

      <Navigation />

      <main className="pt-28 sm:pt-36 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Cover sheet for the exhibit */}
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <div className="exhibit-tab px-4 py-1.5 text-[0.68rem] mb-4" aria-hidden="true">
              Exhibit D — Service Record
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold lowercase tracking-tight text-foreground">
              experience{" "}
              <span className="font-serif italic font-normal">file</span>
              <span className="text-accent">.</span>
            </h1>
            <div className="evidence-id mt-4">EX-EXPERIENCE-01</div>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground max-w-xl">
              Security operations work across monitoring, detection engineering,
              and incident response.
            </p>
          </motion.header>
        </div>

        <WorkExperience showHeader={false} />
      </main>

      <Footer />
    </div>
  );
};

export default ExperiencePage;
