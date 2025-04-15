
import { useEffect, useState, useCallback, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { TerminalInterface } from "@/components/terminal/TerminalInterface";
import { BootSequence } from "@/components/terminal/components/BootSequence";
import { Button } from "@/components/ui/button";
import { Terminal } from "lucide-react";
import { TerminalState } from "@/components/terminal/types";

// Pre-load assets and components for faster loading
const preloadImages = () => {
  const imageUrls = [
    // Add any image URLs for preloading here
  ];
  
  imageUrls.forEach(url => {
    const img = new Image();
    img.src = url;
  });
};

const TerminalPage = () => {
  const [terminalState, setTerminalState] = useState<TerminalState>("open");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    document.title = "Terminal | Kali Dada";
    window.scrollTo(0, 0);
    
    // Preload assets 
    preloadImages();
    
    // Mark as loaded
    setIsLoaded(true);
    
    // Handle ESC key to bypass boot sequence
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && terminalState === "booting") {
        setTerminalState("open");
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [terminalState]);

  const startTerminal = useCallback(() => {
    setTerminalState("booting");
  }, []);

  const completeBootSequence = useCallback(() => {
    setTerminalState("open");
  }, []);

  return (
    <div className="min-h-screen bg-[#0A1020]">
      <Navigation />
      <motion.div 
        className="container mx-auto px-4 pt-24 md:pt-28 pb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <motion.h1
          className="text-2xl md:text-3xl font-bold text-center mb-4 text-cyber-accent"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.3 }}
        >
          Cybersecurity Terminal
        </motion.h1>
        
        <motion.p 
          className="text-cyber-light/80 text-center max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          Access the command line interface to interact with the system. Type commands to explore
          security features and discover hidden functionality.
        </motion.p>
        
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {terminalState === "closed" ? (
              <motion.div
                key="start-button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="flex justify-center my-10"
              >
                <Button 
                  onClick={startTerminal}
                  className="bg-cyber-accent hover:bg-cyber-accent/80 text-black font-mono px-6 py-6"
                >
                  <Terminal className="mr-2 h-5 w-5" />
                  Start Terminal
                </Button>
              </motion.div>
            ) : terminalState === "booting" ? (
              <motion.div
                key="boot-sequence"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <BootSequence onComplete={completeBootSequence} />
              </motion.div>
            ) : (
              <motion.div
                key="terminal-interface"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <Suspense fallback={<div className="w-full h-64 bg-black/50 rounded-lg animate-pulse"></div>}>
                  <TerminalInterface showCloseButton={false} />
                </Suspense>
              </motion.div>
            )}
          </AnimatePresence>
          
          {terminalState === "open" && (
            <motion.div 
              className="mt-6 bg-black/30 backdrop-blur-sm p-4 rounded-lg border border-cyber-accent/20 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <h3 className="text-cyber-accent text-lg font-medium mb-2">Quick Terminal Guide</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 text-cyber-light/90">
                <li className="flex items-center gap-2 transition-colors hover:text-cyber-light">
                  <span className="text-cyber-purple font-mono text-sm">whoami</span> 
                  <span>-</span> 
                  <span>Display user identity</span>
                </li>
                <li className="flex items-center gap-2 transition-colors hover:text-cyber-light">
                  <span className="text-cyber-purple font-mono text-sm">nmap me</span> 
                  <span>-</span> 
                  <span>Run a port scan on the site</span>
                </li>
                <li className="flex items-center gap-2 transition-colors hover:text-cyber-light">
                  <span className="text-cyber-purple font-mono text-sm">decrypt</span> 
                  <span>-</span> 
                  <span>Toggle matrix mode</span>
                </li>
                <li className="flex items-center gap-2 transition-colors hover:text-cyber-light">
                  <span className="text-cyber-purple font-mono text-sm">ctf</span> 
                  <span>-</span> 
                  <span>Start a CTF challenge</span>
                </li>
                <li className="flex items-center gap-2 transition-colors hover:text-cyber-light">
                  <span className="text-cyber-purple font-mono text-sm">trace</span> 
                  <span>-</span> 
                  <span>Trace IP location</span>
                </li>
                <li className="flex items-center gap-2 transition-colors hover:text-cyber-light">
                  <span className="text-cyber-purple font-mono text-sm">osint &lt;target&gt;</span> 
                  <span>-</span> 
                  <span>Search target online footprint</span>
                </li>
                <li className="flex items-center gap-2 transition-colors hover:text-cyber-light">
                  <span className="text-cyber-purple font-mono text-sm">fingerprint</span> 
                  <span>-</span> 
                  <span>Analyze browser data</span>
                </li>
                <li className="flex items-center gap-2 transition-colors hover:text-cyber-light">
                  <span className="text-cyber-purple font-mono text-sm">sudo su</span> 
                  <span>-</span> 
                  <span>Gain root access (password: admin)</span>
                </li>
              </ul>
              
              <p className="mt-4 text-sm text-cyber-light/70">
                <span className="text-cyber-accent">Pro Tip:</span> Press <kbd className="px-2 py-0.5 bg-black/50 rounded border border-cyber-accent/30 text-xs">Alt</kbd> + <kbd className="px-2 py-0.5 bg-black/50 rounded border border-cyber-accent/30 text-xs">T</kbd> anywhere on the page to focus the terminal.
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
      <Footer />
    </div>
  );
};

export default TerminalPage;
