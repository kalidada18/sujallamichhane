
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Projects } from "@/components/Projects";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const ProjectsPage = () => {
  useEffect(() => {
    document.title = "Projects | Sujal Lamichhane (CEH) - Cybersecurity Portfolio";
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
        <Projects />
      </motion.div>
      <Footer />
    </div>
  );
};

export default ProjectsPage;
