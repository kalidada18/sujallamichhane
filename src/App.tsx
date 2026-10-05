import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import RedGlowBackground from "./components/RedGlowBackground";
import Index from "./pages/Index";

// Home stays eager (LCP + SEO). Everything else code-splits:
// zod/RHF/emailjs/label move out of the initial chunk with them.
const Contact = lazy(() => import("./pages/Contact"));
const SkillsPage = lazy(() => import("./pages/SkillsPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ToolsPage = lazy(() => import("./pages/ToolsPage"));
const EducationPage = lazy(() => import("./pages/EducationPage"));
const ResumePage = lazy(() => import("./pages/ResumePage"));
const ExperiencePage = lazy(() => import("./pages/ExperiencePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Secret = lazy(() => import("./pages/Secret"));

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.25,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
} as const;

// Same bg as every page (bg-background, min-h-screen) → no layout shift while chunk loads.
const PageFallback = () => <div className="min-h-screen bg-background" aria-hidden="true" />;

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
      >
        <Suspense fallback={<PageFallback />}>
          <Routes location={location}>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/secret" element={<Secret />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

// index.html hardcodes <html class="light"> — dark mode was removed, so there is
// no theme state to provide.
// reducedMotion="user": every transform/layout animation in the tree collapses
// for visitors with prefers-reduced-motion (opacity fades still run).
const App = () => (
  <div className="min-h-screen bg-background transition-colors duration-300">
    <div className="noise-overlay" aria-hidden="true" />
    <RedGlowBackground />
    <ScrollProgress />
    <Toaster />
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <AnimatedRoutes />
      </MotionConfig>
    </BrowserRouter>
  </div>
);

export default App;
