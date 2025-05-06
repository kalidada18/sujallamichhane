
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const location = useLocation();
  
  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Handle hover behavior
  useEffect(() => {
    // Show navbar at the very top of the page or when hovering
    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY < 80) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    // Hide after delay when mouse moves away
    const handleVisibility = () => {
      if (isHovering) {
        setVisible(true);
      } else if (!isHovering && window.scrollY > 10) {
        // Add delay before hiding
        const timer = setTimeout(() => {
          setVisible(false);
        }, 1000);
        return () => clearTimeout(timer);
      } else if (window.scrollY <= 10) {
        // Always show at top of page
        setVisible(true);
      }
    };

    // Initial visibility setup
    if (window.scrollY <= 10) {
      setVisible(true);
    }

    window.addEventListener('mousemove', handleMouseMove);
    
    // Effect for handling visibility changes based on hover state
    const visibilityEffect = () => {
      handleVisibility();
    };
    
    visibilityEffect();
    const interval = setInterval(visibilityEffect, 200);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, [isHovering]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Tools", path: "/tools" },
    { name: "Education", path: "/education" },
    { name: "Contact", path: "/contact" }
  ];

  const navStyles = {
    top: visible ? '0' : '-80px',
    transition: 'top 0.3s ease-in-out'
  };

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 bg-[#0A1020]/95 backdrop-blur-lg border-b border-indigo-500/10"
      style={navStyles}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-indigo-500 font-medium group-hover:text-indigo-400 transition-colors">CyberSecurity</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3 py-2 rounded-md transition-all duration-300 flex items-center gap-1.5 ${
                  location.pathname === item.path 
                    ? "text-indigo-400 bg-white/5" 
                    : "text-white/80 hover:text-indigo-400 hover:bg-white/5"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white hover:text-indigo-400 focus:outline-none transition-colors duration-300"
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
            className="md:hidden bg-[#0A1020] border-b border-indigo-500/20"
          >
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`px-4 py-3 rounded-md transition-all duration-300 flex items-center gap-2 ${
                      location.pathname === item.path 
                        ? "text-indigo-400 bg-white/5" 
                        : "text-white/80 hover:text-indigo-400 hover:bg-white/5"
                    }`}
                  >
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
