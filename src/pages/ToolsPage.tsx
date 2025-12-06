import { useEffect } from "react";
import { motion } from "framer-motion";
import { Tools } from "@/components/Tools";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import NightSkyBackground from "@/components/NightSkyBackground";

const ToolsPage = () => {
  useEffect(() => {
    document.title = "Security Tools | Sujal Lamichhane (CEH) - Cybersecurity Arsenal";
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
        <Tools />
      </motion.div>
      <Footer />
    </div>
  );
};

export default ToolsPage;
