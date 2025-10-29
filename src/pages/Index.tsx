
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Shield, Code, Wrench, GraduationCap } from "lucide-react";
import { Hero } from "@/components/Hero";
import { HireMe } from "@/components/HireMe";
import { WorkWithMe } from "@/components/WorkWithMe";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { EnhancedChatbot } from "@/components/EnhancedChatbot";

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
      title: "Skills & Expertise",
      description: "Explore my cybersecurity expertise including SIEM engineering, firewall management, and digital forensics.",
      link: "/skills",
      color: "from-blue-500 to-indigo-600",
      icon: Shield
    },
    {
      title: "Security Projects",
      description: "View my cybersecurity projects including multi-layer security integration with SIEM solutions.",
      link: "/projects",
      color: "from-purple-500 to-pink-600",
      icon: Code
    },
    {
      title: "Tools & Technologies",
      description: "Discover the professional cybersecurity tools and technologies I specialize in using daily.",
      link: "/tools",
      color: "from-cyan-500 to-blue-600",
      icon: Wrench
    },
    {
      title: "Education & Certifications",
      description: "Learn about my educational background and industry certifications in cybersecurity.",
      link: "/education",
      color: "from-green-500 to-teal-600",
      icon: GraduationCap
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A1020]">
      <Navigation />
      
      <Hero />
      
      <section ref={sectionRef} className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#080e1b] via-[#0A1020] to-[#0c1428] overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {isSectionInView && (
            <>
              <motion.div 
                className="text-center mb-12 sm:mb-16"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <motion.h2 
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-white"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  Explore My Work
                </motion.h2>
                <motion.p 
                  className="text-gray-300 text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  Discover my expertise in cybersecurity, explore my projects, and learn about my professional journey
                </motion.p>
                <motion.div 
                  className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6 rounded-full shadow-lg shadow-cyan-500/50"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 96, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                ></motion.div>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
                {sections.map((section, index) => (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.1 * index + 0.8, duration: 0.6, ease: "easeOut" }}
                    whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
                    className="group"
                  >
                    <div className="relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 sm:p-8 h-full hover:bg-white/15 hover:border-white/20 transition-all duration-300 group-hover:shadow-2xl overflow-hidden">
                      {/* Animated background gradient on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${section.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                      
                      <div className="relative z-10">
                        <div className="flex items-start gap-4 mb-4">
                          <motion.div 
                            className={`p-3 rounded-lg bg-gradient-to-r ${section.color} shadow-lg`}
                            whileHover={{ scale: 1.15, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <section.icon className="h-6 w-6 text-white" />
                          </motion.div>
                          <div className="flex-1">
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300">
                              {section.title}
                            </h3>
                            <motion.div 
                              className={`h-1 bg-gradient-to-r ${section.color} rounded-full mb-4`}
                              initial={{ width: "4rem" }}
                              whileHover={{ width: "6rem" }}
                              transition={{ duration: 0.3 }}
                            ></motion.div>
                          </div>
                        </div>
                        
                        <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
                          {section.description}
                        </p>
                        
                        <Link 
                          to={section.link}
                          className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-all group-hover:translate-x-2 transform duration-300 font-semibold"
                        >
                          <span>Explore</span>
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                        </Link>
                      </div>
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
      <EnhancedChatbot />
    </div>
  );
};

export default Index;
