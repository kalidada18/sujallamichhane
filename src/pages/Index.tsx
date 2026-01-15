import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HeroBento } from "@/components/home/HeroBento";
import { StatsBento } from "@/components/home/StatsBento";
import { ProjectsBento } from "@/components/home/ProjectsBento";
import { ExperienceBento } from "@/components/home/ExperienceBento";
import { CTABento } from "@/components/home/CTABento";

const Index = () => {
  useEffect(() => {
    document.title = "Sujal Lamichhane | Cybersecurity Professional";
  }, []);

  return (
    <div className="min-h-screen bg-background relative">
      <Navigation />
      
      <main>
        <HeroBento />
        <StatsBento />
        <ProjectsBento />
        <ExperienceBento />
        <CTABento />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
