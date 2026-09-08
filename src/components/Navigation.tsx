import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useResponsive } from "@/hooks/use-responsive";
import { cn } from "@/lib/utils";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const { isMobile, isTablet } = useResponsive();
  const reduce = useReducedMotion();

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

    window.addEventListener("scroll", requestTick, { passive: true });

    return () => {
      window.removeEventListener("scroll", requestTick);
    };
  }, [lastScrollY]);

  useEffect(() => {
    if (isMenuOpen && (isMobile || isTablet)) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen, isMobile, isTablet]);

  const navItems = [
    { name: "Work", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "Experience", path: "/experience" },
    { name: "About", path: "/about" },
    { name: "Education", path: "/education" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{ background: "hsl(var(--background))" }}
        initial={false}
        animate={{
          y: isVisible ? 0 : reduce ? 0 : -112,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        aria-label="Case file navigation"
      >
        {/* Status strip */}
        <div className="file-rule flex items-center justify-between px-4 sm:px-6 lg:px-10 py-1 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground">
          <span className="hidden sm:inline">
            Case file SL-2026 <span className="text-accent">/</span> Subject: Lamichhane, S.
          </span>
          <span className="sm:hidden">Case SL-2026</span>
          <span className="flex items-center gap-1.5">
            Status:
            <span
              className="inline-block h-1.5 w-1.5 animate-status-blink bg-[hsl(var(--evidence))]"
              aria-hidden="true"
            />
            <span className="text-[hsl(var(--evidence))]">Open</span>
          </span>
        </div>

        {/* Main bar */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-2 h-12 border-b border-border">
            {/* Wordmark */}
            <Link
              to="/"
              className="font-display text-base font-semibold lowercase tracking-tight text-foreground shrink-0"
              aria-label="Sujal Lamichhane - Home"
            >
              sujal<span className="text-accent">.</span>
            </Link>

            {/* Desktop exhibit tabs */}
            <div className="hidden md:flex items-end gap-0.5">
              {navItems.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "px-3 pt-1.5 pb-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] border transition-colors",
                      active
                        ? "exhibit-tab -mb-px"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.name}
                  </Link>
                );
              })}

              <Link
                to="/resume"
                className="btn-stamp !min-h-0 ml-3 mb-1 !px-4 !py-1.5 !text-[0.65rem]"
              >
                Resume
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden flex h-10 w-10 items-center justify-center border border-border text-foreground hover:border-accent hover:text-accent transition-colors"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              <AnimatePresence mode="wait">
                {isMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X size={18} strokeWidth={1.5} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu size={18} strokeWidth={1.5} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Filed index — mobile overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden overflow-y-auto"
            style={{ background: "hsl(var(--background))" }}
          >
            <div className="pt-28 px-6 pb-12">
              <p className="evidence-id mb-2">EX-00-INDEX</p>
              <p className="font-display text-2xl lowercase font-semibold tracking-tight mb-8">
                filed under<span className="text-accent">.</span>
              </p>
              <nav aria-label="Mobile navigation">
                <ul>
                  {[{ name: "Home", path: "/" }, ...navItems, { name: "Resume", path: "/resume" }].map(
                    (item) => {
                      const active = location.pathname === item.path;
                      return (
                        <li key={item.name} className="border-b border-border">
                          <Link
                            to={item.path}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "flex items-center justify-between py-4 font-mono text-sm uppercase tracking-[0.18em]",
                              active ? "text-accent" : "text-muted-foreground"
                            )}
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {item.name}
                            <span aria-hidden="true">{active ? "◄" : "+"}</span>
                          </Link>
                        </li>
                      );
                    }
                  )}
                </ul>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
