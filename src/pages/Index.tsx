
import { useEffect, lazy, Suspense } from "react";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Tools } from "@/components/Tools";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Projects } from "@/components/Projects";
import { WorkWithMe } from "@/components/WorkWithMe";
import { HireMe } from "@/components/HireMe";
import { Footer } from "@/components/Footer";

// Loading component for suspense fallbacks
const LoadingFallback = () => (
  <div className="w-full py-20 flex items-center justify-center">
    <div className="h-10 w-10 border-t-2 border-cyber-accent rounded-full animate-spin"></div>
  </div>
);

const Index = () => {
  useEffect(() => {
    document.title = "Sujal Lamichhane | Cybersecurity Expert";
    
    // Prefetch critical resources
    const prefetchResources = () => {
      const imagesToPrefetch = [
        "/lovable-uploads/100dea00-2a24-40d2-b9ef-a3afe770222d.png",
        "/lovable-uploads/2655478e-d8cc-48a0-9a70-168f7d5c4ba4.png",
        "/lovable-uploads/79c2853c-f2db-47f3-9c44-742f4994a626.png"
      ];
      
      imagesToPrefetch.forEach(url => {
        const img = new Image();
        img.src = url;
        // Use setAttribute for non-standard attributes
        img.setAttribute('importance', 'high'); // Hint to browser about importance
      });
    };
    
    // Use requestIdleCallback for non-critical operations
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(prefetchResources);
    } else {
      setTimeout(prefetchResources, 100);
    }
    
    // Add image loading optimization
    if ('loading' in HTMLImageElement.prototype) {
      const images = document.querySelectorAll('img[loading="lazy"]');
      images.forEach(img => {
        if (img instanceof HTMLImageElement) {
          img.src = img.dataset.src || img.src;
        }
      });
    }
  }, []);

  return (
    <div className="bg-[#0A1020] min-h-screen">
      {/* Critical path components loaded immediately */}
      <Hero />
      <HireMe />
      
      {/* Non-critical components */}
      <Suspense fallback={<LoadingFallback />}>
        <Skills />
        <Projects />
        <Tools />
        <Education />
        <Certifications />
        <WorkWithMe />
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
