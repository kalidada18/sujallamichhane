
import { useEffect } from "react";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Tools } from "@/components/Tools";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { HireMe } from "@/components/HireMe";
import { motion, AnimatePresence } from "framer-motion";

const Index = () => {
  useEffect(() => {
    document.title = "Sujal Lamichhane | Cybersecurity Expert";
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="bg-[#0A1020] min-h-screen"
      >
        <Hero />
        <Skills />
        <Tools />
        <Education />
        <Certifications />
        <HireMe />
      </motion.div>
    </AnimatePresence>
  );
};

export default Index;
