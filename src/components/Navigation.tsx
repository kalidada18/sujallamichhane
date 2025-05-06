
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Shield, Code } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);
  const location = useLocation();
  
  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Handle scroll behavior
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      const isScrollingDown = prevScrollPos < currentScrollPos;
      const isScrollingUp = prevScrollPos > currentScrollPos;
      const isScrollingMinimal = currentScrollPos < 10;

      // Always show navbar when at the top
      if (isScrollingMinimal) {
        setVisible(true);
      } 
      // Hide when scrolling down, show when scrolling up
      else if (isScrollingDown && !isMenuOpen) {
        setVisible(false);
      } else if (isScrollingUp) {
        setVisible(true);
      }

      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos, isMenuOpen]);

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
    boxShadow: prevScrollPos > 50 && visible ? '0 4px 20px rgba(0, 0, 0, 0.1)' : 'none'
  };

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 bg-[#0A1020]/95 backdrop-blur-lg border-b border-indigo-500/10 transition-all duration-300"
      style={navStyles}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <Shield className="h-6 w-6 text-indigo-500 group-hover:text-indigo-400 transition-colors" />
            <span className="text-indigo-500 font-medium group-hover:text-indigo-400 transition-colors">Sujal Lamichhane</span>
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
                {item.icon && <item.icon size={16} />}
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
