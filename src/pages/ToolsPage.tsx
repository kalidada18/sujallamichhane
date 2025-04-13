
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Tools } from "@/components/Tools";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const ToolsPage = () => {
  useEffect(() => {
    document.title = "Security Tools | Kali Dada";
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
        {/* Removed the duplicate heading as Tools component already has one */}
        <Tools />
      </motion.div>
      <Footer />
    </div>
  );
};

export default ToolsPage;
