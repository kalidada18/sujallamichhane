
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useResponsive } from "@/hooks/use-responsive";
import { ThemeToggle } from "./ThemeToggle";
import profileImage from "@/assets/sujal-profile.webp";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const { isMobile, isTablet } = useResponsive();
  
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;
    
    const updateScrollY = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsMenuOpen(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
      ticking = false;
    };

    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollY);
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestTick, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', requestTick);
    };
  }, [lastScrollY]);

  useEffect(() => {
    if (isMenuOpen && (isMobile || isTablet)) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen, isMobile, isTablet]);

  const navItems = [
    { name: "Work", path: "/projects" },
    { name: "About", path: "/about" },
    { name: "Education", path: "/education" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <motion.nav 
        className="fixed top-0 left-0 right-0 z-50 py-4"
        style={{ 
          background: 'hsl(var(--background) / 0.5)',
          backdropFilter: 'blur(24px) saturate(1.8)',
          WebkitBackdropFilter: 'blur(24px) saturate(1.8)',
          borderBottom: '1px solid hsl(var(--foreground) / 0.06)',
        }}
        initial={false}
        animate={{ 
          y: isVisible ? 0 : -100,
          opacity: isVisible ? 1 : 0
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            {/* Centered nav pill */}
            <div className="inline-flex items-center gap-1 rounded-full px-2 py-1.5" style={{ background: 'hsl(var(--card) / 0.5)', backdropFilter: 'blur(16px)', border: '1px solid hsl(var(--foreground) / 0.08)', boxShadow: '0 4px 24px hsl(var(--foreground) / 0.06), inset 0 1px 0 hsl(var(--foreground) / 0.06)' }}>
              {/* Logo + Name */}
              <Link to="/" className="flex items-center gap-2.5 pl-1 pr-3" aria-label="Sujal Lamichhane - Home">
                <img 
                  src={profileImage}
                  alt="Sujal Lamichhane"
                  className="w-8 h-8 rounded-full object-cover"
                  loading="eager"
                  width={32}
                  height={32}
                />
                <span className="font-semibold text-sm text-foreground hidden sm:block">Sujal Lamichhane</span>
              </Link>

              {/* Divider */}
              <div className="w-px h-5 bg-border hidden sm:block" />

              {/* Desktop nav links */}
              <div className="hidden sm:flex items-center gap-0.5">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                      location.pathname === item.path 
                        ? "bg-foreground text-background" 
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Resume button */}
              <Link
                to="/resume"
                className="hidden sm:inline-flex px-4 py-1.5 rounded-full text-sm font-medium border border-border text-foreground hover:bg-foreground hover:text-background transition-all duration-200"
              >
                Resume
              </Link>

              {/* Theme toggle */}
              <ThemeToggle />

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="sm:hidden w-8 h-8 flex items-center justify-center text-foreground rounded-full hover:bg-muted transition-colors"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
              >
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <X size={16} />
                    </motion.div>
                  ) : (
                    <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Menu size={16} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-foreground/10 backdrop-blur-sm z-40 sm:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed top-16 left-4 right-4 z-50 sm:hidden bg-card border border-border rounded-2xl shadow-lg overflow-hidden"
            >
              <nav className="p-3" aria-label="Mobile navigation">
                <ul className="space-y-0.5">
                  {[{ name: "Home", path: "/" }, ...navItems, { name: "Resume", path: "/resume" }].map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.path}
                        className={`block py-2.5 px-4 text-sm rounded-xl transition-colors ${
                          location.pathname === item.path 
                            ? "text-foreground bg-muted font-medium" 
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
