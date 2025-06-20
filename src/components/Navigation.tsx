
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Handle scroll and hover behavior
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY < 100) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleVisibility = () => {
      if (isHovering || window.scrollY <= 20) {
        setVisible(true);
      } else if (!isHovering && window.scrollY > 20) {
        const timer = setTimeout(() => {
          setVisible(false);
        }, 1500);
        return () => clearTimeout(timer);
      }
    };

    // Initial setup
    if (window.scrollY <= 20) {
      setVisible(true);
    }

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    const visibilityEffect = () => {
      handleVisibility();
    };
    
    visibilityEffect();
    const interval = setInterval(visibilityEffect, 200);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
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

  return (
    <motion.nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0A1020]/95 backdrop-blur-xl shadow-2xl shadow-blue-500/5' : 'bg-[#0A1020]/80 backdrop-blur-lg'
      } ${scrolled ? 'border-b border-blue-500/20' : 'border-b border-white/5'}`}
      initial={{ y: -100 }}
      animate={{ 
        y: visible ? 0 : -100,
        transition: { 
          type: "spring", 
          stiffness: 300, 
          damping: 30,
          duration: 0.6
        }
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Empty left side for centering */}
          <div className="w-8"></div>

          {/* Desktop Navigation - Centered */}
          <div className="hidden md:flex items-center space-x-2 bg-white/5 backdrop-blur-lg rounded-full px-6 py-2 border border-white/10">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={item.path}
                  className={`relative px-4 py-2 rounded-full transition-all duration-300 flex items-center gap-1.5 font-medium group ${
                    location.pathname === item.path 
                      ? "text-white bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30" 
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {/* Active indicator */}
                  {location.pathname === item.path && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  {/* Hover effect */}
                  <motion.div
                    className="absolute inset-0 bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  
                  <span className="relative z-10">{item.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative p-2 text-white hover:text-blue-400 focus:outline-none transition-colors duration-300 bg-white/5 backdrop-blur-lg rounded-lg border border-white/10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="md:hidden bg-[#0A1020]/95 backdrop-blur-xl border-b border-blue-500/20 shadow-2xl"
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col space-y-3">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={item.path}
                      className={`relative px-6 py-4 rounded-xl transition-all duration-300 flex items-center gap-3 font-medium group ${
                        location.pathname === item.path 
                          ? "text-white bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30" 
                          : "text-white/80 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/10"
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        location.pathname === item.path 
                          ? "bg-blue-400 shadow-lg shadow-blue-400/50" 
                          : "bg-white/30 group-hover:bg-white/60"
                      }`} />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{item.name}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
