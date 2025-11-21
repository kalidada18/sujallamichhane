
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Tools } from "@/components/Tools";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const ToolsPage = () => {
  useEffect(() => {
    document.title = "Security Tools | Sujal Lamichhane (CEH) - Cybersecurity Arsenal";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1020] via-[#0c1428] to-[#1a2a4a] relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.2s' }} />
      </div>
      
      <Navigation />
      <motion.div 
        className="container mx-auto px-4 pt-28 pb-16 relative z-10"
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
