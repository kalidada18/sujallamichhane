
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal as TerminalIcon, Wifi, Shield, Zap, HelpCircle, User, Braces } from "lucide-react";

type CommandHistory = {
  command: string;
  output: React.ReactNode;
  isError?: boolean;
};

export const TerminalInterface = () => {
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<CommandHistory[]>([]);
  const [terminalTheme, setTerminalTheme] = useState<"cyber" | "matrix">("cyber");
  const [cursorBlink, setCursorBlink] = useState(true);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Available commands and their handlers
  const commands = {
    help: () => (
      <div className="space-y-1 my-1">
        <p className="text-cyber-accent">Available commands:</p>
        <p><span className="text-cyber-purple font-mono">whoami</span> - Display user identity</p>
        <p><span className="text-cyber-purple font-mono">nmap me</span> - Run a port scan on the site</p>
        <p><span className="text-cyber-purple font-mono">decrypt</span> - Toggle matrix mode</p>
        <p><span className="text-cyber-purple font-mono">ctf</span> - Start a capture the flag challenge</p>
        <p><span className="text-cyber-purple font-mono">clear</span> - Clear the terminal</p>
        <p><span className="text-cyber-purple font-mono">ls</span> - List directory contents</p>
        <p><span className="text-cyber-purple font-mono">banner</span> - Display the terminal banner</p>
      </div>
    ),
    
    whoami: () => (
      <div>
        <p className="text-cyber-gold">user: guest-hacker</p>
        <p>privileges: read-only</p>
        <p>session: {Math.random().toString(36).substring(2, 10)}</p>
      </div>
    ),
    
    "nmap me": () => {
      // Add scanning animation
      playClickSound();
      return (
        <div className="space-y-1 my-1 font-mono">
          <p className="text-cyber-green">Starting Nmap 7.93 at {new Date().toLocaleTimeString()}</p>
          <p>Scanning target IP 192.168.1.{Math.floor(Math.random() * 255)} [3 ports]</p>
          <p className="text-green-500 my-1">PORT     STATE    SERVICE</p>
          <p>22/tcp   closed   ssh</p>
          <p>80/tcp   open     http</p>
          <p>443/tcp  open     https</p>
          <p className="mt-1 text-cyber-blue">Nmap scan completed in {(Math.random() * 2).toFixed(2)} seconds</p>
        </div>
      );
    },
    
    decrypt: () => {
      // Toggle matrix mode
      playClickSound();
      setTerminalTheme(terminalTheme === "cyber" ? "matrix" : "cyber");
      return <p>Terminal decryption {terminalTheme === "cyber" ? "enabled" : "disabled"}</p>;
    },
    
    ctf: () => {
      playClickSound();
      return (
        <div className="space-y-2 my-2">
          <p className="text-yellow-400 text-lg">🚩 CTF Challenge Initiated</p>
          <p>Find the hidden flag in this website. Hint: Check the source.</p>
          <p className="text-xs opacity-70 hidden">FLAG: kali_dada_c7f_m4573r_2025</p>
        </div>
      );
    },
    
    clear: () => {
      setCommandHistory([]);
      return null;
    },
    
    ls: () => (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 my-1">
        <span className="text-blue-400">projects/</span>
        <span className="text-blue-400">tools/</span>
        <span className="text-blue-400">skills/</span>
        <span className="text-green-400">resume.pdf</span>
        <span className="text-green-400">contact.txt</span>
        <span className="text-yellow-400">.hidden</span>
      </div>
    ),
    
    banner: () => (
      <pre className="text-cyber-accent text-xs sm:text-sm leading-tight my-2 font-mono">
{`
 ██ ▄█▀    ▄▄▄       ██▓     ██▓    
 ██▄█▒    ▒████▄    ▓██▒    ▓██▒    
▓████▄    ▒██  ▀█▄  ▒██░    ▒██░    
▓█   ▓██▒ ░██▄▄▄▄██ ▒██░    ▒██░    
▒██████▒▒  ▓█   ▓██▒░██████▒░██████▒
▒ ▒▓▒ ▒ ░  ▒▒   ▓▒█░░ ▒░▓  ░░ ▒░▓  ░
░ ░▒  ░ ░   ▒   ▒▒ ░░ ░ ▒  ░░ ░ ▒  ░
░  ░  ░     ░   ▒     ░ ░     ░ ░   
      ░         ░  ░    ░  ░    ░  ░
`}
      </pre>
    )
  };

  // Auto-scroll to bottom when command history changes
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commandHistory]);

  // Focus the input field when terminal is clicked
  useEffect(() => {
    const handleTerminalClick = () => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    };

    const terminal = terminalRef.current;
    if (terminal) {
      terminal.addEventListener("click", handleTerminalClick);
    }

    // Show welcome message on first load
    setCommandHistory([
      { 
        command: "banner", 
        output: commands.banner() 
      },
      { 
        command: "", 
        output: (
          <p className="text-cyber-accent mb-2">
            Welcome to the Kali Dada Terminal. Type <span className="text-cyber-gold font-mono">help</span> to see available commands.
          </p>
        ) 
      }
    ]);

    return () => {
      if (terminal) {
        terminal.removeEventListener("click", handleTerminalClick);
      }
    };
  }, []);

  const playClickSound = () => {
    const audio = new Audio();
    audio.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";
    audio.volume = 0.2;
    audio.play();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const trimmedInput = input.trim().toLowerCase();
    playClickSound();
    
    // Process the command
    const commandFn = Object.entries(commands).find(([cmd]) => 
      trimmedInput === cmd || (cmd.includes(' ') && trimmedInput.startsWith(cmd))
    );

    let output: React.ReactNode;
    let isError = false;

    if (commandFn) {
      output = commandFn[1]();
    } else {
      output = <p className="text-red-400">Command not found: {input}</p>;
      isError = true;
    }

    setCommandHistory([...commandHistory, { command: input, output, isError }]);
    setInput("");
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className={`w-full h-[70vh] rounded-lg overflow-hidden border ${
        terminalTheme === "cyber" 
          ? "border-cyber-accent/30 bg-[#0A1020]/95" 
          : "border-green-500/30 bg-black"
      } shadow-lg`}
    >
      <div className="flex items-center px-4 py-2 bg-black/50 border-b border-gray-800">
        <TerminalIcon className={terminalTheme === "cyber" ? "text-cyber-accent mr-2" : "text-green-500 mr-2"} size={18} />
        <span className={terminalTheme === "cyber" ? "text-white/80" : "text-green-400"}>
          kali@terminal:~$
        </span>
      </div>
      
      <div 
        ref={terminalRef}
        className={`h-full overflow-y-auto p-4 font-mono text-sm ${
          terminalTheme === "cyber" ? "text-white/90" : "text-green-400"
        }`}
        style={{ maxHeight: "calc(70vh - 40px)" }}
      >
        {commandHistory.map((entry, i) => (
          <div key={i} className="mb-3">
            {entry.command && (
              <div className="flex items-start mb-1">
                <span className={terminalTheme === "cyber" ? "text-cyber-purple mr-2" : "text-green-600 mr-2"}>
                  kali@terminal:~$
                </span>
                <span className={entry.isError ? "text-red-400" : "text-white/90"}>
                  {entry.command}
                </span>
              </div>
            )}
            <div className={`ml-0 ${terminalTheme === "cyber" ? "" : "text-green-400"}`}>
              {entry.output}
            </div>
          </div>
        ))}
        
        <form onSubmit={handleSubmit} className="flex items-center mt-2">
          <span className={terminalTheme === "cyber" ? "text-cyber-purple mr-2" : "text-green-600 mr-2"}>
            kali@terminal:~$
          </span>
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => setCursorBlink(true)}
              onBlur={() => setCursorBlink(false)}
              className={`w-full bg-transparent outline-none ${
                terminalTheme === "cyber" ? "text-white/90" : "text-green-400"
              }`}
              autoFocus
            />
            {input === "" && cursorBlink && (
              <motion.span 
                className={`absolute top-0 left-0 inline-block w-2.5 h-5 ${
                  terminalTheme === "cyber" ? "bg-white/80" : "bg-green-400"
                }`}
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
          </div>
        </form>
      </div>
    </motion.div>
  );
};
