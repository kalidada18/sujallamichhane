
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

  // Handle scroll and hover behavior with smoother timing
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY < 120) {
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
        }, 2500); // Increased delay for better UX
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
    const interval = setInterval(visibilityEffect, 300); // Slower polling for smoother feel
    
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        scrolled ? 'bg-[#0A1020]/98 backdrop-blur-2xl shadow-2xl shadow-blue-500/10' : 'bg-[#0A1020]/85 backdrop-blur-xl'
      } ${scrolled ? 'border-b border-blue-500/30' : 'border-b border-white/10'}`}
      initial={{ y: -100 }}
      animate={{ 
        y: visible ? 0 : -100,
        transition: { 
          type: "spring", 
          stiffness: 200, 
          damping: 35,
          duration: 0.8
        }
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          {/* Logo/Brand */}
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SL</span>
            </div>
            <span className="text-white font-semibold text-lg hidden sm:block">Sujal Lamichhane</span>
          </motion.div>

          {/* Desktop Navigation - Centered */}
          <div className="hidden md:flex items-center space-x-1 bg-white/8 backdrop-blur-xl rounded-2xl px-8 py-3 border border-white/15 shadow-lg">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                <Link
                  to={item.path}
                  className={`relative px-5 py-3 rounded-xl transition-all duration-500 ease-out flex items-center gap-2 font-medium group ${
                    location.pathname === item.path 
                      ? "text-white bg-gradient-to-r from-blue-500/30 to-purple-500/30 border border-blue-400/40 shadow-lg shadow-blue-500/20" 
                      : "text-white/75 hover:text-white hover:bg-white/12 hover:shadow-md"
                  }`}
                >
                  {/* Active indicator with layout animation */}
                  {location.pathname === item.path && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/25 to-purple-500/25 rounded-xl border border-blue-400/40"
                      transition={{ type: "spring", stiffness: 250, damping: 30 }}
                    />
                  )}
                  
                  {/* Enhanced hover effect */}
                  <motion.div
                    className="absolute inset-0 bg-white/8 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-400"
                    whileHover={{ scale: 1.02 }}
                  />
                  
                  <span className="relative z-10 transition-transform duration-300 group-hover:scale-105">{item.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative p-3 text-white hover:text-blue-400 focus:outline-none transition-all duration-400 bg-white/8 backdrop-blur-xl rounded-xl border border-white/15"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -180, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 180, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 180, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -180, opacity: 0 }}
                  transition={{ duration: 0.3 }}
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
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="md:hidden bg-[#0A1020]/98 backdrop-blur-2xl border-b border-blue-500/25 shadow-2xl"
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex flex-col space-y-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08, duration: 0.4 }}
                  >
                    <Link
                      to={item.path}
                      className={`relative px-8 py-5 rounded-2xl transition-all duration-500 ease-out flex items-center gap-4 font-medium group ${
                        location.pathname === item.path 
                          ? "text-white bg-gradient-to-r from-blue-500/25 to-purple-500/25 border border-blue-400/40 shadow-lg shadow-blue-500/20" 
                          : "text-white/80 hover:text-white hover:bg-white/12 border border-transparent hover:border-white/15"
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-full transition-all duration-400 ${
                        location.pathname === item.path 
                          ? "bg-blue-400 shadow-lg shadow-blue-400/60" 
                          : "bg-white/40 group-hover:bg-white/70 group-hover:scale-125"
                      }`} />
                      <span className="group-hover:translate-x-2 transition-transform duration-400">{item.name}</span>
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
