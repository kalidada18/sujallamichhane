
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Terminal, Shield, Code } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  
  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Tools", path: "/tools" },
    { name: "Education", path: "/education" },
    { name: "Contact", path: "/contact" },
    { name: "Terminal", path: "/terminal", icon: Terminal }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A1020]/90 backdrop-blur-lg border-b border-cyber-accent/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative overflow-hidden rounded-full border-2 border-cyber-accent transition-all duration-300 group-hover:border-cyber-purple">
              <img 
                src="/lovable-uploads/79c2853c-f2db-47f3-9c44-742f4994a626.png" 
                alt="Kali Dada" 
                className="h-10 w-10 object-cover transform transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-cyber-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <span className="text-cyber-accent font-bold text-lg group-hover:text-cyber-purple transition-colors duration-300">Kali Dada</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3 py-2 rounded-md transition-all duration-300 flex items-center gap-1.5 ${
                  location.pathname === item.path 
                    ? "text-cyber-accent bg-white/5" 
                    : "text-cyber-light/80 hover:text-cyber-accent hover:bg-white/5"
                }`}
              >
                {item.icon && <item.icon size={16} />}
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-cyber-light hover:text-cyber-accent focus:outline-none transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0A1020] border-b border-cyber-accent/20"
          >
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`px-4 py-3 rounded-md transition-all duration-300 flex items-center gap-2 ${
                      location.pathname === item.path 
                        ? "text-cyber-accent bg-white/5" 
                        : "text-cyber-light/80 hover:text-cyber-accent hover:bg-white/5"
                    }`}
                  >
                    {item.icon && <item.icon size={18} />}
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
