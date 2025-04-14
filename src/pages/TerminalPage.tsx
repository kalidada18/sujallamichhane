
import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { TerminalInterface } from "@/components/terminal/TerminalInterface";
import { BootSequence } from "@/components/terminal/components/BootSequence";
import { Button } from "@/components/ui/button";
import { Terminal, X } from "lucide-react";
import { TerminalState } from "@/components/terminal/types";

const TerminalPage = () => {
  const [terminalState, setTerminalState] = useState<TerminalState>("closed");

  useEffect(() => {
    document.title = "Terminal | Kali Dada";
    window.scrollTo(0, 0);
    
    // Handle ESC key to close terminal
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && (terminalState === "open" || terminalState === "booting")) {
        setTerminalState("closed");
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

  const closeTerminal = useCallback(() => {
    setTerminalState("closed");
  }, []);

  return (
    <div className="min-h-screen bg-[#0A1020]">
      <Navigation />
      <motion.div 
        className="container mx-auto px-4 pt-28 pb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-cyber-light/80 text-center max-w-2xl mx-auto mb-8">
          Access the command line interface to interact with the system. Type commands to explore
          security features and discover hidden functionality.
        </p>
        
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
                <button
                  onClick={closeTerminal}
                  className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1 z-10 hover:bg-red-600 transition-colors shadow-md"
                  aria-label="Close Terminal"
                >
                  <X className="h-5 w-5" />
                </button>
                <TerminalInterface showCloseButton={false} />
              </motion.div>
            )}
          </AnimatePresence>
          
          {terminalState !== "closed" && (
            <p className="text-cyber-light/50 text-xs text-center mt-3">
              Press ESC key to close the terminal
            </p>
          )}
          
          {terminalState === "open" && (
            <div className="mt-6 bg-black/20 p-4 rounded-lg border border-cyber-accent/20">
              <h3 className="text-cyber-accent text-lg font-medium mb-2">Quick Terminal Guide</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 text-cyber-light/80">
                <li className="flex items-center gap-2">
                  <span className="text-cyber-purple font-mono text-sm">whoami</span> 
                  <span>-</span> 
                  <span>Display user identity</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyber-purple font-mono text-sm">nmap me</span> 
                  <span>-</span> 
                  <span>Run a port scan on the site</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyber-purple font-mono text-sm">decrypt</span> 
                  <span>-</span> 
                  <span>Toggle matrix mode</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyber-purple font-mono text-sm">ctf</span> 
                  <span>-</span> 
                  <span>Start a CTF challenge</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyber-purple font-mono text-sm">trace</span> 
                  <span>-</span> 
                  <span>Trace IP location</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyber-purple font-mono text-sm">osint &lt;target&gt;</span> 
                  <span>-</span> 
                  <span>Search target online footprint</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyber-purple font-mono text-sm">fingerprint</span> 
                  <span>-</span> 
                  <span>Analyze browser data</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </motion.div>
      <Footer />
    </div>
  );
};

export default TerminalPage;
