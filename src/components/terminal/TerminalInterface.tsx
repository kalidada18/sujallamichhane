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
  const [terminalTheme, setTerminalTheme] = useState<"cyber" | "matrix" | "alert">("cyber");
  const [cursorBlink, setCursorBlink] = useState(true);
  const [matrixMode, setMatrixMode] = useState(false);
  const [alertMode, setAlertMode] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Matrix effect
  useEffect(() => {
    if (!matrixMode || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = [];
    
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * canvas.height);
    }
    
    const matrix = () => {
      if (!ctx) return;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#0F0';
      ctx.font = `${fontSize}px monospace`;
      
      for (let i = 0; i < drops.length; i++) {
        const text = String.fromCharCode(Math.floor(Math.random() * 128));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        
        drops[i]++;
      }
    };
    
    const intervalId = setInterval(matrix, 50);
    
    return () => {
      clearInterval(intervalId);
    };
  }, [matrixMode]);
  
  // Generate cybersecurity quotes
  const getCyberQuote = () => {
    const quotes = [
      "Security is a process, not a product. - Bruce Schneier",
      "The only truly secure system is one that is powered off, cast in a block of concrete and sealed in a lead-lined room with armed guards. - Gene Spafford",
      "If you think technology can solve your security problems, then you don't understand the problems and you don't understand the technology. - Bruce Schneier",
      "The best way to find a vulnerability is to think like a hacker. - Kevin Mitnick",
      "The human factor is the weakest link in cybersecurity. - Unknown",
      "Privacy is not an option, and it shouldn't be the price we accept for just getting on the Internet. - Gary Kovacs",
      "Amateurs hack systems, professionals hack people. - Bruce Schneier",
      "The more systems we have, the more vulnerabilities we have. - Wolf Richter",
      "The goal of security is not to build a system that is theoretically secure, but to build one that is practically secure. - James Gosling",
      "If you spend more on coffee than on IT security, you will be hacked. What's more, you deserve to be hacked. - Richard Clarke"
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
  };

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
        <p><span className="text-cyber-purple font-mono">sudo hack</span> - Attempt to hack with sudo</p>
        <p><span className="text-cyber-purple font-mono">sudo make me a sandwich</span> - Request food</p>
        <p><span className="text-cyber-purple font-mono">matrix</span> - Activate matrix animation</p>
        <p><span className="text-cyber-purple font-mono">motd</span> - Display message of the day</p>
        <p><span className="text-cyber-purple font-mono">fortune</span> - Get cybersecurity wisdom</p>
        <p><span className="text-cyber-purple font-mono">payloads</span> - Show payload types</p>
        <p><span className="text-cyber-purple font-mono">trace</span> - Simulate a traceroute</p>
        <p><span className="text-cyber-purple font-mono">man [command]</span> - Display command manual</p>
        <p><span className="text-cyber-purple font-mono">exploit me</span> - Try to exploit the system</p>
        <p><span className="text-cyber-purple font-mono">reboot</span> - Reboot the terminal</p>
        <p><span className="text-cyber-purple font-mono">sysinfo</span> - Show system information</p>
        <p><span className="text-cyber-purple font-mono">fingerprint</span> - Scan fingerprint</p>
        <p><span className="text-cyber-purple font-mono">rm -rf /</span> - Delete system (attempt)</p>
        <p><span className="text-cyber-purple font-mono">code red</span> - Activate alert mode</p>
        <p><span className="text-cyber-purple font-mono">inject</span> - Attempt JS injection</p>
        <p><span className="text-cyber-purple font-mono">nuke</span> - Launch nuclear option</p>
        <p><span className="text-cyber-purple font-mono">phish</span> - Attempt phishing</p>
        <p><span className="text-cyber-purple font-mono">uptime</span> - Show server uptime</p>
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
    ),
    
    "sudo hack": () => (
      <p className="text-red-400">Permission denied: You're not root. Try again 😎</p>
    ),
    
    "sudo make me a sandwich": () => (
      <p className="text-green-400">Okay. 🥪 Done. You're welcome, hacker.</p>
    ),
    
    matrix: () => {
      playClickSound();
      setMatrixMode(!matrixMode);
      return <p className="text-green-400">Matrix mode {matrixMode ? "deactivated" : "activated"}</p>;
    },
    
    motd: () => (
      <p className="text-cyber-accent font-bold my-2">Welcome to HackerVerse - Knowledge is your greatest exploit.</p>
    ),
    
    fortune: () => (
      <p className="italic text-cyan-300 p-2 border border-dashed border-cyan-800 my-2">{getCyberQuote()}</p>
    ),
    
    osint: () => (
      <div className="my-2">
        <p className="text-yellow-400">Redirecting to OSINT resources...</p>
        <p className="text-sm opacity-70">(This is a simulated redirect in a real terminal)</p>
      </div>
    ),
    
    payloads: () => (
      <div className="my-2">
        <p className="text-red-400">Available payloads:</p>
        <p>XSS, SQLi, LFI, RCE, XXE... wait, this is legal right? 🤔</p>
      </div>
    ),
    
    trace: () => {
      // Simulate tracing output
      playClickSound();
      return (
        <div className="space-y-1 my-1 font-mono">
          <p>Tracing route to localhost [127.0.0.1]</p>
          <p>over a maximum of 30 hops:</p>
          <p>  1     1 ms     1 ms     1 ms  localhost [127.0.0.1]</p>
          <p className="text-green-500">Trace complete.</p>
        </div>
      );
    },
    
    "exploit me": () => (
      <p className="text-blue-400">Nice try. I'm fully patched. 🛡️</p>
    ),
    
    reboot: () => {
      playClickSound();
      // Simulate reboot with countdown
      setCommandHistory(prev => [...prev, { 
        command: "",
        output: <p className="text-yellow-400">System rebooting in 3 seconds...</p>
      }]);
      
      setTimeout(() => {
        setCommandHistory([{ 
          command: "",
          output: (
            <>
              <p className="text-cyber-accent mb-2">System rebooted successfully!</p>
              <p className="text-cyber-accent mb-2">
                Welcome to the Kali Dada Terminal. Type <span className="text-cyber-gold font-mono">help</span> to see available commands.
              </p>
            </>
          )
        }]);
      }, 3000);
      
      return <p className="blinking text-red-500">REBOOT INITIATED</p>;
    },
    
    sysinfo: () => (
      <div className="space-y-1 my-1">
        <p><span className="text-blue-400">OS:</span> Kali Linux 2023.1</p>
        <p><span className="text-blue-400">Kernel:</span> 6.1.0-kali5-amd64</p>
        <p><span className="text-blue-400">Shell:</span> bash 5.2.15</p>
        <p><span className="text-blue-400">RAM:</span> 16.0 GB</p>
        <p><span className="text-blue-400">GPU:</span> NVIDIA RTX 3060</p>
        <p><span className="text-blue-400">CPU:</span> AMD Ryzen 7 5800X (16) @ 3.800GHz</p>
      </div>
    ),
    
    fingerprint: () => {
      playClickSound();
      return (
        <div className="space-y-1 my-2">
          <p className="text-cyber-blue">Scanning fingerprint...</p>
          <div className="flex items-center space-x-2 my-2">
            <motion.div 
              className="h-8 w-8 bg-cyber-accent rounded-md"
              animate={{ 
                opacity: [0.2, 1, 0.2],
                scale: [0.95, 1.05, 0.95]
              }}
              transition={{ duration: 2, repeat: 1 }}
            />
            <p className="text-sm text-cyber-light/70">Place finger on scanner</p>
          </div>
          <p className="text-green-400">Access granted for user: guest-hacker</p>
        </div>
      );
    },
    
    "rm -rf /": () => {
      playClickSound();
      // Simulate system self-destruct
      return (
        <div>
          <p className="text-red-500 font-bold">DANGER: System self-destruct initiated!</p>
          <p className="text-red-300">Just kidding, this would be highly illegal in a real system 😂</p>
          <p className="text-yellow-400 mt-2">Aborting dangerous command...</p>
        </div>
      );
    },
    
    "code red": () => {
      playClickSound();
      setTerminalTheme("alert");
      setAlertMode(true);
      
      // Auto-disable after 5 seconds
      setTimeout(() => {
        setTerminalTheme("cyber");
        setAlertMode(false);
      }, 5000);
      
      return (
        <div className="space-y-1 my-2">
          <p className="text-red-500 font-bold text-lg blinking">⚠️ ALERT MODE ACTIVATED ⚠️</p>
          <p className="text-red-300">Security breach detected! Countermeasures engaged.</p>
          <p className="text-gray-300 text-sm">(Alert mode will deactivate in 5 seconds)</p>
        </div>
      );
    },
    
    inject: () => (
      <div className="my-2">
        <p className="text-yellow-500 font-mono">Attempting JS injection...</p>
        <p className="font-mono text-sm opacity-70">{"console.log(document.cookie);"}</p>
        <p className="text-red-400 mt-1">Injection blocked by security measures!</p>
        <p className="mt-1">Got root? Just kidding.</p>
      </div>
    ),
    
    nuke: () => (
      <div className="space-y-1 my-2">
        <p className="text-red-500 font-bold blinking">LAUNCHING...</p>
        <p className="text-yellow-400">Abort! This is an ethical site.</p>
        <p className="text-green-400">Launch sequence terminated.</p>
      </div>
    ),
    
    phish: () => (
      <p className="text-blue-400">Social engineering attempt detected. You are too smart for this 😅</p>
    ),
    
    uptime: () => {
      // Calculate time since page loaded
      const now = new Date();
      const pageLoadTime = new Date(performance.timing.navigationStart);
      const diff = now.getTime() - pageLoadTime.getTime();
      
      // Format as days, hours, minutes, seconds
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      return (
        <div className="my-2">
          <p className="font-mono">
            {`${now.toLocaleTimeString()} up ${days ? days + ' days, ' : ''}${hours}:${minutes.toString().padStart(2, '0')}, 1 user, load average: 0.52, 0.58, 0.59`}
          </p>
          <p className="text-cyber-light/70 text-sm mt-1">This server's been live since you opened this tab.</p>
        </div>
      );
    }
  };

  // Handle man [command]
  const handleManCommand = (commandArg: string) => {
    const targetCmd = commandArg.trim().toLowerCase();
    
    const manPages: Record<string, string> = {
      whoami: "Prints current hacker ID and session information.",
      ls: "Lists files and directories in the current location.",
      clear: "Clears the terminal screen.",
      nmap: "Network exploration and security auditing utility.",
      ctf: "Initiates a Capture The Flag challenge.",
      banner: "Displays the terminal's ASCII art banner.",
      help: "Displays a list of available commands.",
      matrix: "Toggles the Matrix-style animation in the background.",
      sudo: "Execute a command as the superuser.",
      fortune: "Displays a random cybersecurity quote.",
      trace: "Traces the route packets take to a network host.",
      reboot: "Restarts the terminal session.",
      sysinfo: "Displays system information.",
      fingerprint: "Simulates biometric authentication.",
      uptime: "Shows how long the system has been running."
    };
    
    if (targetCmd in manPages) {
      return (
        <div className="space-y-2 my-2">
          <p className="text-yellow-300 font-bold">MANUAL: {targetCmd}</p>
          <p className="whitespace-pre-wrap">{manPages[targetCmd]}</p>
          <p className="text-xs text-cyber-light/60 mt-4">Press q to exit (just kidding, this is a simulated man page)</p>
        </div>
      );
    } else {
      return <p className="text-red-400">No manual entry for {targetCmd}</p>;
    }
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
    if (trimmedInput.startsWith('man ')) {
      // Handle man command separately
      const commandArg = trimmedInput.substring(4);
      const output = handleManCommand(commandArg);
      setCommandHistory([...commandHistory, { command: input, output }]);
    } else {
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
    }
    
    setInput("");
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className={`w-full h-[70vh] rounded-lg overflow-hidden border relative ${
        terminalTheme === "cyber" 
          ? "border-cyber-accent/30 bg-[#0A1020]/95" 
          : terminalTheme === "matrix"
            ? "border-green-500/30 bg-black"
            : "border-red-500/50 bg-black"
      } shadow-lg`}
    >
      {matrixMode && (
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 z-0 opacity-40"
        />
      )}
      
      {alertMode && (
        <div className="absolute inset-0 z-0 border-8 border-red-500 animate-pulse pointer-events-none"></div>
      )}
      
      <div className={`flex items-center px-4 py-2 bg-black/50 border-b ${
        terminalTheme === "alert" ? "border-red-800" : "border-gray-800"
      }`}>
        <TerminalIcon 
          className={
            terminalTheme === "cyber" 
              ? "text-cyber-accent mr-2" 
              : terminalTheme === "matrix" 
                ? "text-green-500 mr-2"
                : "text-red-500 mr-2 animate-pulse"
          } 
          size={18} 
        />
        <span className={
          terminalTheme === "cyber" 
            ? "text-white/80" 
            : terminalTheme === "matrix"
              ? "text-green-400"
              : "text-red-400"
        }>
          kali@terminal:~$
        </span>
      </div>
      
      <div 
        ref={terminalRef}
        className={`h-full overflow-y-auto p-4 font-mono text-sm relative z-10 ${
          terminalTheme === "cyber" 
            ? "text-white/90" 
            : terminalTheme === "matrix"
              ? "text-green-400"
              : "text-red-200"
        }`}
        style={{ maxHeight: "calc(70vh - 40px)" }}
      >
        {commandHistory.map((entry, i) => (
          <div key={i} className="mb-3">
            {entry.command && (
              <div className="flex items-start mb-1">
                <span className={
                  terminalTheme === "cyber" 
                    ? "text-cyber-purple mr-2" 
                    : terminalTheme === "matrix"
                      ? "text-green-600 mr-2"
                      : "text-red-400 mr-2"
                }>
                  kali@terminal:~$
                </span>
                <span className={entry.isError ? "text-red-400" : "text-white/90"}>
                  {entry.command}
                </span>
              </div>
            )}
            <div className={`ml-0 ${
              terminalTheme === "cyber" 
                ? "" 
                : terminalTheme === "matrix"
                  ? "text-green-400"
                  : "text-red-200"
            }`}>
              {entry.output}
            </div>
          </div>
        ))}
        
        <form onSubmit={handleSubmit} className="flex items-center mt-2">
          <span className={
            terminalTheme === "cyber" 
              ? "text-cyber-purple mr-2" 
              : terminalTheme === "matrix"
                ? "text-green-600 mr-2"
                : "text-red-400 mr-2"
          }>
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
                terminalTheme === "cyber" 
                  ? "text-white/90" 
                  : terminalTheme === "matrix"
                    ? "text-green-400"
                    : "text-red-200"
              }`}
              autoFocus
            />
            {input === "" && cursorBlink && (
              <motion.span 
                className={`absolute top-0 left-0 inline-block w-2.5 h-5 ${
                  terminalTheme === "cyber" 
                    ? "bg-white/80" 
                    : terminalTheme === "matrix"
                      ? "bg-green-400"
                      : "bg-red-400"
                }`}
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
          </div>
        </form>
      </div>
      
      {/* Fix: Remove the jsx property which is causing the TypeScript error */}
      <style>
        {`
        .blinking {
          animation: blink 0.8s linear infinite;
        }
        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0.3; }
          100% { opacity: 1; }
        }
        `}
      </style>
    </motion.div>
  );
};
