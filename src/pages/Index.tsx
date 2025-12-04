
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Shield, Code, Wrench, GraduationCap } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";

const Index = () => {
  const sectionRef = useRef(null);
  const isSectionInView = useInView(sectionRef, { once: true, amount: 0.1 });

  useEffect(() => {
    document.title = "Sujal Lamichhane | Cybersecurity Expert";
  }, []);

  const sections = [
    {
      title: "Skills & Expertise",
      description: "Explore my cybersecurity expertise including SIEM engineering, firewall management, and digital forensics.",
      link: "/skills",
      icon: Shield
    },
    {
      title: "Security Projects",
      description: "View my cybersecurity projects including multi-layer security integration with SIEM solutions.",
      link: "/projects",
      icon: Code
    },
    {
      title: "Tools & Technologies",
      description: "Discover the professional cybersecurity tools and technologies I specialize in using daily.",
      link: "/tools",
      icon: Wrench
    },
    {
      title: "Education & Certifications",
      description: "Learn about my educational background and industry certifications in cybersecurity.",
      link: "/education",
      icon: GraduationCap
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero />
      
      <section ref={sectionRef} className="relative py-16 sm:py-20 md:py-28 bg-card overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {isSectionInView && (
            <>
              <motion.div 
                className="text-center mb-12 sm:mb-16 md:mb-20"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <motion.h2 
                  className="heading-lg text-foreground mb-4 sm:mb-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  Explore My Work
                </motion.h2>
                <motion.p 
                  className="text-muted-foreground paragraph-base max-w-2xl mx-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  Discover my expertise in cybersecurity, explore my projects, and learn about my professional journey
                </motion.p>
                <motion.div 
                  className="w-20 h-1 bg-foreground mx-auto mt-6 rounded-full"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "5rem", opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                ></motion.div>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
                {sections.map((section, index) => (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index + 0.8, duration: 0.6, ease: "easeOut" }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="group"
                  >
                    <Link to={section.link}>
                      <div className="relative bg-background border border-border rounded-2xl p-6 sm:p-8 h-full hover:border-foreground/30 hover:shadow-lg transition-all duration-300">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="p-3 rounded-xl bg-muted">
                            <section.icon className="h-6 w-6 text-foreground" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-foreground/80 transition-colors">
                              {section.title}
                            </h3>
                          </div>
                        </div>
                        
                        <p className="text-muted-foreground paragraph-base mb-6">
                          {section.description}
                        </p>
                        
                        <div className="inline-flex items-center text-foreground font-medium group-hover:gap-3 gap-2 transition-all">
                          <span>Explore</span>
                          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
