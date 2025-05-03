
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { HireMe } from "@/components/HireMe";
import { WorkWithMe } from "@/components/WorkWithMe";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";

const Index = () => {
  // Using refs for intersection observer to improve performance
  const hireMeRef = useRef(null);
  const workWithMeRef = useRef(null);
  const sectionRef = useRef(null);

  const isHireMeInView = useInView(hireMeRef, { once: true, amount: 0.1 });
  const isWorkWithMeInView = useInView(workWithMeRef, { once: true, amount: 0.1 });
  const isSectionInView = useInView(sectionRef, { once: true, amount: 0.1 });

  useEffect(() => {
    document.title = "Sujal Lamichhane | Cybersecurity Expert";
    
    // Optimize initial load
    const prefetchImages = () => {
      const urls = [
        "/lovable-uploads/c2d208a2-4340-48b7-9992-95f3ff6252c3.png", 
        "/lovable-uploads/100dea00-2a24-40d2-b9ef-a3afe770222d.png", 
        "/lovable-uploads/79c2853c-f2db-47f3-9c44-742f4994a626.png"
      ];
      urls.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = url;
        document.head.appendChild(link);
      });
    };
    
    // Defer non-critical operations
    if (window.requestIdleCallback) {
      window.requestIdleCallback(prefetchImages);
    } else {
      setTimeout(prefetchImages, 100);
    }
  }, []);

  const sections = [
    {
      title: "Skills & Expertise",
      description: "Explore my areas of expertise in cybersecurity including penetration testing, network security, and digital forensics.",
      link: "/skills",
      color: "from-blue-800 to-blue-600"
    },
    {
      title: "Projects",
      description: "View my portfolio of cybersecurity projects, research, and contributions.",
      link: "/projects",
      color: "from-blue-700 to-blue-500"
    },
    {
      title: "Tools & Technologies",
      description: "Discover the cybersecurity tools and technologies I specialize in.",
      link: "/tools",
      color: "from-blue-600 to-blue-400"
    },
    {
      title: "Education & Certifications",
      description: "Learn about my educational background and industry certifications in cybersecurity.",
      link: "/education",
      color: "from-blue-500 to-blue-300"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A1020]">
      <Navigation />
      
      <Hero />
      
      <section ref={sectionRef} className="py-16 md:py-24 bg-[#080e1b]">
        <div className="container mx-auto px-4">
          {isSectionInView && (
            <>
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-center mb-12 text-cyber-accent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Explore My Work
              </motion.h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {sections.map((section, index) => (
                  <motion.div
                    key={section.title}
                    className="glass-card overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <div className="p-6">
                      <div className={`h-2 w-24 mb-4 rounded bg-gradient-to-r ${section.color}`}></div>
                      <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">{section.title}</h3>
                      <p className="text-cyber-light/70 mb-6">{section.description}</p>
                      <Link 
                        to={section.link}
                        className="inline-flex items-center text-cyber-accent hover:text-cyber-accent/80 transition-colors"
                      >
                        Explore <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
      
      <div ref={hireMeRef}>
        {isHireMeInView && <HireMe />}
      </div>
      
      <div ref={workWithMeRef}>
        {isWorkWithMeInView && <WorkWithMe />}
      </div>
      
      <Footer />
    </div>
  );
};

export default Index;
