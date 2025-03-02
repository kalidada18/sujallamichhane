
import { useEffect, Suspense, lazy } from "react";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Tools } from "@/components/Tools";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Projects } from "@/components/Projects";
import { WorkWithMe } from "@/components/WorkWithMe";
import { HireMe } from "@/components/HireMe";
import { Footer } from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    document.title = "Sujal Lamichhane | Cybersecurity Researcher";
    
    // Optimize initial load
    const prefetchImages = () => {
      const urls = [
        "/lovable-uploads/100dea00-2a24-40d2-b9ef-a3afe770222d.png",
        "/lovable-uploads/79c2853c-f2db-47f3-9c44-742f4994a626.png"
      ];
      urls.forEach(url => {
        const img = new Image();
        img.src = url;
      });
    };
    
    // Defer non-critical operations
    if (window.requestIdleCallback) {
      window.requestIdleCallback(prefetchImages);
    } else {
      setTimeout(prefetchImages, 200);
    }
  }, []);

  return (
    <div className="bg-[#0A1020] min-h-screen">
      <Hero />
      <HireMe />
      <Skills />
      <Projects />
      <Tools />
      <Education />
      <Certifications />
      <WorkWithMe />
      <Footer />
    </div>
  );
};

export default Index;
