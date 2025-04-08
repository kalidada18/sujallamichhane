
import { motion } from "framer-motion";
import { Hero } from "@/components/Hero";
import { HireMe } from "@/components/HireMe";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingNavDemo } from "@/components/FloatingNavDemo";

const HomePage = () => {
  return (
    <div className="bg-cyber-dark min-h-screen pt-16">
      <Navigation />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Hero />
        <FloatingNavDemo />
        <HireMe />
        <Footer />
      </motion.div>
    </div>
  );
};

export default HomePage;
