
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
    
    // Optimize initial load with image preloading
    const preloadImages = () => {
      const urls = [
        "/lovable-uploads/7aea702d-3f2b-469a-bb3e-6253e18d01d7.png",
        "/lovable-uploads/c2d208a2-4340-48b7-9992-95f3ff6252c3.png", 
        "/lovable-uploads/100dea00-2a24-40d2-b9ef-a3afe770222d.png", 
        "/lovable-uploads/79c2853c-f2db-47f3-9c44-742f4994a626.png"
      ];
      urls.forEach(url => {
        const img = new Image();
        img.src = url;
      });
    };
    
    // Execute preloading immediately for critical images
    preloadImages();
  }, []);

  const sections = [
    {
      title: "Core Skills & Expertise",
      description: "Explore comprehensive cybersecurity competencies including advanced penetration testing, digital forensics, and enterprise security architecture.",
      link: "/skills",
      color: "from-blue-600 to-cyan-500"
    },
    {
      title: "Security Projects",
      description: "View professional cybersecurity projects, research initiatives, and practical security implementations.",
      link: "/projects",
      color: "from-purple-600 to-blue-500"
    },
    {
      title: "Professional Arsenal",
      description: "Discover advanced cybersecurity tools, frameworks, and technologies used in professional security operations.",
      link: "/tools",
      color: "from-cyan-600 to-teal-500"
    },
    {
      title: "Education & Certifications",
      description: "Learn about academic background, professional certifications, and continuous learning in cybersecurity.",
      link: "/education",
      color: "from-indigo-600 to-purple-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1426] via-[#1A2332] to-[#0F1729]">
      <Navigation />
      
      <Hero />
      
      <section ref={sectionRef} className="py-24 bg-gradient-to-br from-[#0F1729] via-[#1A2332] to-[#0B1426]">
        <div className="container mx-auto px-4">
          {isSectionInView && (
            <>
              <motion.div 
                className="text-center mb-20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                  Professional Portfolio
                </h2>
                <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                  Comprehensive showcase of cybersecurity expertise, practical implementations, and professional achievements
                </p>
                <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-8"></div>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {sections.map((section, index) => (
                  <motion.div
                    key={section.title}
                    className="group"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15, duration: 0.6 }}
                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  >
                    <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 h-full shadow-2xl group-hover:shadow-blue-500/10 group-hover:border-blue-500/30 transition-all duration-300">
                      <div className={`h-2 w-24 mb-6 rounded-full bg-gradient-to-r ${section.color}`}></div>
                      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-300 transition-colors">
                        {section.title}
                      </h3>
                      <p className="text-slate-300 mb-8 leading-relaxed text-lg">
                        {section.description}
                      </p>
                      <Link 
                        to={section.link}
                        className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors font-semibold text-lg group/link"
                      >
                        Explore Portfolio 
                        <ArrowRight className="ml-2 h-5 w-5 group-hover/link:translate-x-1 transition-transform" />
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
