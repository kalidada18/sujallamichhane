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

      <main className="pt-28 sm:pt-36 pb-8 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="border-b border-foreground/10 pb-8 mb-4"
          >
            <h1 className="font-display font-semibold lowercase tracking-[-0.035em] text-5xl sm:text-6xl md:text-7xl text-foreground mb-5">
              experience<span className="text-accent">.</span>
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
              Security operations work across monitoring, detection engineering, and incident response.
            </p>
          </motion.div>
        </div>

        <WorkExperience showHeader={false} />
      </main>

      <Footer />
    </div>
  );
};

export default ExperiencePage;
