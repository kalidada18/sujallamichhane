import { useEffect } from "react";
import { motion } from "framer-motion";
import { Projects } from "@/components/Projects";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import NightSkyBackground from "@/components/NightSkyBackground";

const ProjectsPage = () => {
  useEffect(() => {
    document.title = "Projects | Sujal Lamichhane (CEH) - Cybersecurity Portfolio";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background dotted-grid-bg relative">
      <NightSkyBackground />
      <Navigation />
      <motion.div 
        className="container mx-auto px-4 pt-28 pb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Projects />
      </motion.div>
      <Footer />
    </div>
  );
};

export default ProjectsPage;
