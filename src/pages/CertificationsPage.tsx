
import { motion } from "framer-motion";
import { Certifications } from "@/components/Certifications";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useEffect } from "react";

const CertificationsPage = () => {
  useEffect(() => {
    document.title = "Certifications | Sujal Lamichhane";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-cyber-dark min-h-screen pt-16">
      <Navigation />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Certifications />
        <Footer />
      </motion.div>
    </div>
  );
};

export default CertificationsPage;
