
import { useEffect, lazy, Suspense } from "react";
import { Hero } from "@/components/Hero";
import { WorkWithMe } from "@/components/WorkWithMe";
import { Footer } from "@/components/Footer";

// Lazy load components - Make sure these are properly exported as default exports
const Skills = lazy(() => import("@/components/Skills").then(module => ({ default: module.Skills })));
const Tools = lazy(() => import("@/components/Tools").then(module => ({ default: module.Tools })));
const Education = lazy(() => import("@/components/Education").then(module => ({ default: module.Education })));
const Certifications = lazy(() => import("@/components/Certifications").then(module => ({ default: module.Certifications })));
const Projects = lazy(() => import("@/components/Projects").then(module => ({ default: module.Projects })));
const HireMe = lazy(() => import("@/components/HireMe").then(module => ({ default: module.HireMe })));

// Loading fallback component
const SectionLoader = () => (
  <div className="w-full py-16 flex justify-center items-center">
    <div className="h-8 w-8 rounded-full border-4 border-cyber-accent/30 border-t-cyber-accent animate-spin"></div>
  </div>
);

const Index = () => {
  useEffect(() => {
    document.title = "Sujal Lamichhane | Cybersecurity Expert";
    
    // Optimize image loading with loading priority
    const prefetchCriticalImages = () => {
      const imageUrls = [
        "/lovable-uploads/79c2853c-f2db-47f3-9c44-742f4994a626.png" // Avatar image
      ];
      
      imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
        img.loading = "eager";
        img.fetchPriority = "high";
      });
    };
    
    // Prefetch other images with low priority
    const prefetchNonCriticalImages = () => {
      const urls = [
        "/lovable-uploads/100dea00-2a24-40d2-b9ef-a3afe770222d.png"
      ];
      
      urls.forEach(url => {
        const img = new Image();
        img.src = url;
        img.loading = "lazy";
      });
    };
    
    // Execute immediate image loading
    prefetchCriticalImages();
    
    // Defer non-critical operations
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(prefetchNonCriticalImages);
    } else {
      setTimeout(prefetchNonCriticalImages, 200);
    }
  }, []);

  return (
    <div className="bg-[#0A1020] min-h-screen">
      {/* Critical render path - load immediately */}
      <Hero />
      
      {/* Lazy load components below the fold */}
      <Suspense fallback={<SectionLoader />}>
        <HireMe />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <Skills />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <Projects />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <Tools />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <Education />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <Certifications />
      </Suspense>
      
      <WorkWithMe />
      <Footer />
    </div>
  );
};

export default Index;
