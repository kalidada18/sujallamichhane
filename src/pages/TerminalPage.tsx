
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { TerminalInterface } from "@/components/terminal/TerminalInterface";

const TerminalPage = () => {
  useEffect(() => {
    document.title = "Terminal | Kali Dada";
    window.scrollTo(0, 0);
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
          <TerminalInterface />
          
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
                <span className="text-cyber-purple font-mono text-sm">fortune</span> 
                <span>-</span> 
                <span>Display hacker wisdom</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
      <Footer />
    </div>
  );
};

export default TerminalPage;
