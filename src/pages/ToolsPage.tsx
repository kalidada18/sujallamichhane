
import { motion } from "framer-motion";
import { Tools } from "@/components/Tools";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useEffect } from "react";

const ToolsPage = () => {
  useEffect(() => {
    document.title = "Security Arsenal | Sujal Lamichhane";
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
        <Tools />
        <Footer />
      </motion.div>
    </div>
  );
};

export default ToolsPage;
