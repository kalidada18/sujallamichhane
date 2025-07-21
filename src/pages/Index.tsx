
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Shield, Code, Wrench, GraduationCap } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ProfessionalStats } from "@/components/ProfessionalStats";
import { FeaturedWork } from "@/components/FeaturedWork";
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
    <div className="min-h-screen bg-gradient-to-b from-[#0A1020] via-[#0c1428] to-[#091123]">
      <Navigation />
      
      <Hero />
      
      <ProfessionalStats />
      
      <FeaturedWork />
      
      <section ref={sectionRef} className="py-20 bg-gradient-to-b from-[#0A1020] to-[#0c1428]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {isSectionInView && (
            <>
              <motion.div 
                className="text-center mb-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 font-poppins">
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Explore</span> My Expertise
                </h2>
                <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
                  Discover comprehensive cybersecurity solutions, explore cutting-edge projects, 
                  and learn about my professional journey in protecting digital assets
                </p>
                <div className="w-32 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 mx-auto mt-8 rounded-full"></div>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {sections.map((section, index) => (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15, duration: 0.6 }}
                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                    className="group"
                  >
                    <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 h-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 group-hover:shadow-2xl overflow-hidden">
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
                        <div className={`absolute inset-0 bg-gradient-to-br ${section.color} blur-2xl`}></div>
                      </div>
                      
                      <div className="relative flex items-start gap-6 mb-6">
                        <div className={`p-4 rounded-2xl bg-gradient-to-br ${section.color} group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <section.icon className="h-8 w-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors font-poppins">
                            {section.title}
                          </h3>
                          <div className={`h-1 w-20 bg-gradient-to-r ${section.color} rounded-full`}></div>
                        </div>
                      </div>
                      
                      <p className="relative text-gray-300 text-lg leading-relaxed mb-8">
                        {section.description}
                      </p>
                      
                      <Link 
                        to={section.link}
                        className="relative inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-all duration-300 group-hover:translate-x-2 transform font-semibold"
                      >
                        <span>Explore Details</span>
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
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
      <EnhancedChatbot />
    </div>
  );
};

export default Index;
