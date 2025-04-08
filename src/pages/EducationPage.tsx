
import { motion } from "framer-motion";
import { Education } from "@/components/Education";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useEffect } from "react";

const EducationPage = () => {
  useEffect(() => {
    document.title = "Education | Sujal Lamichhane";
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
        <Education />
        <Footer />
      </motion.div>
    </div>
  );
};

export default EducationPage;
