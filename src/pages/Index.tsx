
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
      
      <section ref={sectionRef} className="relative py-12 sm:py-16 md:py-20 lg:py-28 bg-gradient-to-b from-[#080e1b] via-[#0A1020] to-[#0c1428] overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
          <div className="absolute top-1/2 left-1/2 w-48 sm:w-72 h-48 sm:h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {isSectionInView && (
            <>
              <motion.div 
                className="text-center mb-10 sm:mb-14 md:mb-16 lg:mb-20"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <motion.h2 
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-5 md:mb-6 px-4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-300 to-blue-400">
                    Explore My Work
                  </span>
                </motion.h2>
                <motion.p 
                  className="text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl lg:max-w-3xl mx-auto leading-relaxed px-6 sm:px-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  Discover my expertise in cybersecurity, explore my projects, and learn about my professional journey
                </motion.p>
                <motion.div 
                  className="w-20 sm:w-24 md:w-28 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 mx-auto mt-5 sm:mt-6 rounded-full shadow-lg shadow-cyan-500/50"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "7rem", opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                ></motion.div>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-7 lg:gap-8 max-w-6xl mx-auto px-2 sm:px-4">
                {sections.map((section, index) => (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.1 * index + 0.8, duration: 0.6, ease: "easeOut" }}
                    whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
                    className="group"
                  >
                    <div className="relative bg-gradient-to-br from-white/5 via-white/8 to-white/10 backdrop-blur-lg border border-white/10 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 lg:p-8 h-full hover:bg-white/15 hover:border-white/20 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-cyan-500/20 overflow-hidden">
                      {/* Animated background gradient on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${section.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                      
                      <div className="relative z-10">
                        <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-5">
                          <motion.div 
                            className={`p-2.5 sm:p-3 rounded-lg bg-gradient-to-r ${section.color} shadow-lg flex-shrink-0`}
                            whileHover={{ scale: 1.15, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <section.icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                          </motion.div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-cyan-300 transition-colors duration-300">
                              {section.title}
                            </h3>
                            <motion.div 
                              className={`h-1 bg-gradient-to-r ${section.color} rounded-full mb-3 sm:mb-4`}
                              initial={{ width: "3rem" }}
                              whileHover={{ width: "5rem" }}
                              transition={{ duration: 0.3 }}
                            ></motion.div>
                          </div>
                        </div>
                        
                        <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-5 sm:mb-6">
                          {section.description}
                        </p>
                        
                        <Link 
                          to={section.link}
                          className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-all group-hover:translate-x-2 transform duration-300 font-semibold text-sm sm:text-base"
                        >
                          <span>Explore</span>
                          <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform duration-300" />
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
