
import { Link, useLocation } from "react-router-dom";
import { Home, Briefcase, Shield, GraduationCap, Award, Navigation2 } from "lucide-react";
import { motion } from "framer-motion";

export const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/skills", icon: Briefcase, label: "Skills" },
    { path: "/projects", icon: Briefcase, label: "Projects" },
    { path: "/tools", icon: Shield, label: "Arsenal" },
    { path: "/education", icon: GraduationCap, label: "Education" },
    { path: "/certifications", icon: Award, label: "Certifications" },
    { path: "/floating-nav", icon: Navigation2, label: "FloatingNav" },
  ];

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-cyber-dark/90 backdrop-blur-md fixed top-0 left-0 right-0 z-50 border-b border-cyber-accent/10"
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-center md:justify-between items-center py-4">
          <Link to="/" className="hidden md:block text-xl font-bold text-white hover:text-cyber-accent transition-colors">
            Sujal Lamichhane
          </Link>
          
          <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-4 overflow-x-auto no-scrollbar">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-2 sm:px-3 py-2 rounded-md text-sm transition-all ${
                    isActive 
                      ? "text-cyber-accent bg-white/5 border-b-2 border-cyber-accent" 
                      : "text-white/70 hover:text-cyber-accent hover:bg-white/5"
                  }`}
                >
                  <item.icon className="h-4 w-4 mr-1 sm:mr-2" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
