
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const EducationPage = () => {
  useEffect(() => {
    document.title = "Education & Certifications | Sujal Lamichhane";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A1020]">
      <Navigation />
      <motion.div 
        className="container mx-auto px-4 pt-28 pb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue bg-clip-text text-transparent">
          Education & Certifications
        </h1>
        <div className="space-y-20">
          <div>
            <h2 className="text-3xl font-bold text-center mb-8 text-cyber-accent">
              Education
            </h2>
            <Education />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-center mb-8 text-cyber-accent">
              Certifications
            </h2>
            <Certifications />
          </div>
        </div>
      </motion.div>
      <Footer />
    </div>
  );
};

export default EducationPage;
