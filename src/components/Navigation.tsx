
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { House, FolderKanban, UserRound, FileUser, Menu, X, Linkedin, Github, Mail, Wrench, GraduationCap, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useResponsive } from "@/hooks/use-responsive";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ThemeToggle } from "./ThemeToggle";
import { Magnetic } from "./ui/magnetic";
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
    { name: "Home", path: "/", icon: House },
    { name: "About", path: "/about", icon: UserRound },
    { name: "Projects", path: "/projects", icon: FolderKanban },
    { name: "Skills", path: "/skills", icon: ShieldCheck },
    { name: "Tools", path: "/tools", icon: Wrench },
    { name: "Education", path: "/education", icon: GraduationCap },
    { name: "Resume", path: "/resume", icon: FileUser },
  ];

  const socialLinks = [
    { icon: Linkedin, url: "https://www.linkedin.com/in/sujal-lamichhane/", label: "LinkedIn" },
    { icon: Github, url: "https://github.com/sujallamichhane18", label: "GitHub" },
    { icon: Mail, url: "/contact", label: "Email", isInternal: true },
  ];

  return (
    <TooltipProvider delayDuration={100}>
      <>
        <motion.nav 
          className="nav-responsive"
          initial={false}
          animate={{ 
            y: isVisible ? 0 : -100,
            opacity: isVisible ? 1 : 0
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="responsive-container">
            <div className="flex justify-between items-center">
              {/* Mobile/Tablet Logo - Profile Photo */}
              <Link to="/" className="flex lg:hidden items-center" aria-label="Sujal Lamichhane - Home">
                <img 
                  src={profileImage}
                  alt="Sujal Lamichhane - Certified Ethical Hacker"
                  className="w-9 h-9 rounded-full object-cover border-2 border-foreground/20 hover:border-foreground/40 transition-colors"
                  loading="eager"
                  width={36}
                  height={36}
                />
              </Link>

              {/* Desktop Logo - Profile Photo */}
              <Link to="/" className="hidden lg:flex items-center" aria-label="Sujal Lamichhane - Home">
                <img 
                  src={profileImage}
                  alt="Sujal Lamichhane - Certified Ethical Hacker"
                  className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover border-2 border-foreground/20 hover:border-foreground/40 transition-colors"
                  loading="eager"
                  width={48}
                  height={48}
                />
              </Link>

              {/* Desktop Navigation - Center Pill - Only visible on large screens */}
              <nav className="nav-pill hidden lg:flex" aria-label="Main navigation">
                {navItems.map((item) => (
                  <Tooltip key={item.name}>
                    <TooltipTrigger asChild>
                      <Link
                        to={item.path}
                        className={`nav-icon-btn ${location.pathname === item.path ? 'active' : ''}`}
                        aria-label={item.name}
                      >
                        <item.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom" className="bg-foreground text-background text-xs font-medium px-2 py-1">
                      {item.name}
                    </TooltipContent>
                  </Tooltip>
                ))}
              </nav>

              {/* Desktop Right Section - Social Links + Theme Toggle */}
              <div className="hidden lg:flex items-center gap-2">
                {socialLinks.map((link) => (
                  <Tooltip key={link.label}>
                    <TooltipTrigger asChild>
                      <Magnetic strength={0.3}>
                        {link.isInternal ? (
                          <Link
                            to={link.url}
                            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full border border-border text-foreground hover:bg-muted transition-colors"
                            aria-label={link.label}
                          >
                            <link.icon className="h-4 w-4" />
                          </Link>
                        ) : (
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full border border-border text-foreground hover:bg-muted transition-colors"
                            aria-label={link.label}
                          >
                            <link.icon className="h-4 w-4" />
                          </a>
                        )}
                      </Magnetic>
                    </TooltipTrigger>
                    <TooltipContent side="bottom" className="bg-foreground text-background text-xs font-medium px-2 py-1">
                      {link.label}
                    </TooltipContent>
                  </Tooltip>
                ))}
                <Magnetic strength={0.3}>
                  <ThemeToggle />
                </Magnetic>
              </div>

              {/* Mobile/Tablet Right Section */}
              <div className="flex lg:hidden items-center gap-1.5">
                <ThemeToggle />
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-muted rounded-lg border border-border transition-all duration-200"
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMenuOpen}
                >
                  <AnimatePresence mode="wait">
                    {isMenuOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <X size={18} />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Menu size={18} />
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
                className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
                onClick={() => setIsMenuOpen(false)}
              />
              
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="fixed top-16 sm:top-20 left-4 right-4 z-50 lg:hidden bg-card border border-border rounded-2xl shadow-lg safe-area"
              >
                <nav className="p-4 sm:p-6" aria-label="Mobile navigation">
                  <ul className="space-y-1">
                    {navItems.map((item, index) => (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                      >
                        <Link
                          to={item.path}
                          className={`mobile-nav-item flex items-center gap-3 ${
                            location.pathname === item.path 
                              ? "text-foreground bg-muted font-medium" 
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <item.icon className="h-5 w-5" />
                          <span>{item.name}</span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                  
                  {/* Mobile Social Links */}
                  <div className="flex items-center justify-center gap-4 mt-6 pt-6 border-t border-border">
                    {socialLinks.map((link) => (
                      link.isInternal ? (
                        <Link
                          key={link.label}
                          to={link.url}
                          className="touch-target rounded-full border border-border text-foreground hover:bg-muted transition-colors"
                          onClick={() => setIsMenuOpen(false)}
                          aria-label={link.label}
                        >
                          <link.icon className="h-5 w-5" />
                        </Link>
                      ) : (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="touch-target rounded-full border border-border text-foreground hover:bg-muted transition-colors"
                          aria-label={link.label}
                        >
                          <link.icon className="h-5 w-5" />
                        </a>
                      )
                    ))}
                  </div>
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </>
    </TooltipProvider>
  );
};
