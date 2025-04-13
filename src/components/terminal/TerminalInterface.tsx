
import React, { useState, useRef, useEffect, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Terminal as TerminalIcon, Wifi, Shield, Zap, HelpCircle, 
  User, Braces, List, Flame, Database, Server, Code, 
  Network, Lock, Search, GitBranch, Box, Cpu
} from "lucide-react";

type CommandHistory = {
  command: string;
  output: React.ReactNode;
  isError?: boolean;
};

// Function to simulate a click sound (placeholder - no actual sound implemented)
const playClickSound = () => {
  // This would play a sound in a real implementation
  console.log("Click sound effect would play here");
};

export const TerminalInterface = () => {
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<CommandHistory[]>([]);
  const [terminalTheme, setTerminalTheme] = useState<"cyber" | "matrix" | "alert">("cyber");
  const [cursorBlink, setCursorBlink] = useState(true);
  const [matrixMode, setMatrixMode] = useState(false);
  const [alertMode, setAlertMode] = useState(false);
  const [commandsHistory, setCommandsHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [ctfActive, setCtfActive] = useState(false);
  const [flagInput, setFlagInput] = useState("");
  const [flagSubmitted, setFlagSubmitted] = useState(false);
  
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const navigate = useNavigate();
  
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
  
  // List of available commands for autocomplete
  const availableCommands = [
    "help", "whoami", "ls skills", "pwd", "cd", "cat flag.txt", "sudo", "echo", 
    "clear", "history", "nmap", "ping", "man", "boot", "osint", "selfdestruct",
    "scanme", "matrix", "quiz", "levelup", "haxor", "fortune", "recon", "banner", 
    "nmap me", "decrypt", "ctf", "sudo hack", "sudo make me a sandwich", "motd", 
    "payloads", "trace", "exploit me", "reboot", "sysinfo", "fingerprint", 
    "rm -rf /", "code red", "inject", "nuke", "phish", "uptime", "cd projects",
    "cd skills", "cd tools", "cd education", "cd terminal", "cd contact", "cd home",
    "sudo apt update"
  ];
  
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

  // Skills and tools for ls skills command
  const skills = [
    {
      category: "Network Security",
      tools: ["Wireshark", "Nmap", "Burp Suite", "Metasploit", "Snort"]
    },
    {
      category: "Web Application Security",
      tools: ["OWASP ZAP", "SQLmap", "Nikto", "Dirb", "WebGoat"]
    },
    {
      category: "System Security",
      tools: ["OpenVAS", "Lynis", "ClamAV", "Nessus", "OSSEC"]
    },
    {
      category: "Cryptography",
      tools: ["OpenSSL", "GPG", "HashCat", "John the Ripper", "TrueCrypt"]
    },
    {
      category: "OSINT",
      tools: ["Maltego", "Shodan", "theHarvester", "Recon-ng", "SpiderFoot"]
    }
  ];

  // Available commands and their handlers
  const commands = {
    help: () => (
      <div className="space-y-1 my-1">
        <p className="text-cyber-accent">Available commands:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
          <p><span className="text-cyber-purple font-mono">whoami</span> - Display user identity</p>
          <p><span className="text-cyber-purple font-mono">ls skills</span> - List skill categories and tools</p>
          <p><span className="text-cyber-purple font-mono">pwd</span> - Show current directory</p>
          <p><span className="text-cyber-purple font-mono">cd [dir]</span> - Change directory (use page names)</p>
          <p><span className="text-cyber-purple font-mono">cat flag.txt</span> - Display secret flag</p>
          <p><span className="text-cyber-purple font-mono">sudo</span> - Attempt to use sudo</p>
          <p><span className="text-cyber-purple font-mono">echo [text]</span> - Display text</p>
          <p><span className="text-cyber-purple font-mono">clear</span> - Clear the terminal</p>
          <p><span className="text-cyber-purple font-mono">history</span> - Show command history</p>
          <p><span className="text-cyber-purple font-mono">nmap [target]</span> - Network scan</p>
          <p><span className="text-cyber-purple font-mono">ping [target]</span> - Ping simulation</p>
          <p><span className="text-cyber-purple font-mono">man [command]</span> - Show manual page</p>
          <p><span className="text-cyber-purple font-mono">boot</span> - Simulate system boot</p>
          <p><span className="text-cyber-purple font-mono">osint</span> - List OSINT tools</p>
          <p><span className="text-cyber-purple font-mono">selfdestruct</span> - Fun countdown</p>
          <p><span className="text-cyber-purple font-mono">scanme</span> - Secret scan</p>
          <p><span className="text-cyber-purple font-mono">matrix</span> - Matrix animation</p>
          <p><span className="text-cyber-purple font-mono">quiz</span> - Cybersecurity quiz</p>
          <p><span className="text-cyber-purple font-mono">levelup</span> - Boost skills</p>
          <p><span className="text-cyber-purple font-mono">haxor</span> - Hack attempt</p>
          <p><span className="text-cyber-purple font-mono">fortune</span> - Random fortune</p>
          <p><span className="text-cyber-purple font-mono">recon</span> - Run recon operation</p>
          <p><span className="text-cyber-purple font-mono">banner</span> - Show ASCII banner</p>
          <p><span className="text-cyber-purple font-mono">decrypt</span> - Toggle theme</p>
          <p><span className="text-cyber-purple font-mono">ctf</span> - Start a CTF challenge</p>
          <p><span className="text-cyber-purple font-mono">sudo apt update</span> - Update system packages</p>
          <p><span className="text-cyber-purple font-mono">rm -rf /</span> - !!! Caution !!!</p>
        </div>
        <p className="text-gray-400 text-sm mt-2">Press Tab for autocomplete, use Up/Down arrow keys for history.</p>
      </div>
    ),
    
    whoami: () => (
      <div>
        <p className="text-cyber-gold">user: guest-hacker</p>
        <p>privileges: read-only</p>
        <p>session: {Math.random().toString(36).substring(2, 10)}</p>
      </div>
    ),
    
    "ls skills": () => (
      <div className="space-y-3 my-2">
        {skills.map((skill, index) => (
          <div key={index} className="space-y-1">
            <p className="text-cyber-accent font-semibold">{skill.category}/</p>
            <div className="pl-4 grid grid-cols-2 gap-x-4">
              {skill.tools.map((tool, idx) => (
                <p key={idx} className="text-cyber-light">└─ {tool}</p>
              ))}
            </div>
          </div>
        ))}
        <p className="text-gray-400 text-sm mt-1">Total: {skills.length} categories, {skills.reduce((acc, skill) => acc + skill.tools.length, 0)} tools</p>
      </div>
    ),
    
    pwd: () => (
      <p className="text-cyber-light">/home/guest_hax0r/portfolio</p>
    ),
    
    cd: (args: string) => {
      if (!args) return <p className="text-red-400">Please specify a directory.</p>;
      
      const destination = args.toLowerCase().trim();
      
      // Handle navigation to website pages
      const pageMap: Record<string, string> = {
        "home": "/",
        "projects": "/projects",
        "skills": "/skills",
        "tools": "/tools",
        "education": "/education",
        "terminal": "/terminal",
        "contact": "/contact"
      };
      
      if (pageMap[destination]) {
        setTimeout(() => {
          navigate(pageMap[destination]);
        }, 800);
        
        return <p className="text-green-400">Changing directory to {destination}...</p>;
      }
      
      return <p className="text-red-400">Directory not found: '{destination}'</p>;
    },
    
    "cat flag.txt": () => (
      <div className="space-y-1 my-1">
        <p className="text-yellow-300 font-mono">----------- CTF FLAG -----------</p>
        <p className="text-green-400 font-mono">FLAG{"h4ck3r_w12ard_2025"}</p>
        <p className="text-yellow-300 font-mono">--------------------------------</p>
        <p className="text-gray-400 text-xs mt-1">Congratulations! You found the hidden flag.</p>
      </div>
    ),
    
    sudo: () => (
      <p className="text-red-400">You are not in the sudoers file. This incident will be reported.</p>
    ),
    
    echo: (args: string) => (
      <p>{args || ""}</p>
    ),
    
    clear: () => {
      // This function should be empty as it's handled directly in handleSubmit
      return null;
    },
    
    history: () => {
      return (
        <div className="space-y-1 my-1">
          <p className="text-cyber-accent">Command History:</p>
          {commandsHistory.length === 0 ? (
            <p className="text-gray-400">No commands in history yet.</p>
          ) : (
            <div className="space-y-0.5">
              {commandsHistory.map((cmd, index) => (
                <p key={index}>
                  <span className="text-cyber-purple mr-2">{index + 1}</span> {cmd}
                </p>
              ))}
            </div>
          )}
        </div>
      );
    },
    
    nmap: (args: string) => {
      const target = args || "localhost";
      playClickSound();
      return (
        <div className="space-y-1 my-1 font-mono">
          <p className="text-cyber-green">Starting Nmap 7.93 at {new Date().toLocaleTimeString()}</p>
          <p>Scanning target {target} [3 ports]</p>
          <p className="text-green-500 my-1">PORT     STATE    SERVICE</p>
          <p>22/tcp   {Math.random() > 0.5 ? "open" : "closed"}   ssh</p>
          <p>80/tcp   open     http</p>
          <p>443/tcp  open     https</p>
          <p className="mt-1 text-cyber-blue">Nmap scan completed in {(Math.random() * 2).toFixed(2)} seconds</p>
        </div>
      );
    },
    
    "nmap me": () => commands.nmap("me"),
    
    ping: (args: string) => {
      const target = args || "localhost";
      const pingTimes = [
        (Math.random() * 10 + 20).toFixed(2),
        (Math.random() * 10 + 18).toFixed(2),
        (Math.random() * 10 + 22).toFixed(2),
        (Math.random() * 10 + 19).toFixed(2)
      ];
      
      return (
        <div className="space-y-1 my-1 font-mono">
          <p>PING {target} ({target === "localhost" ? "127.0.0.1" : "192.168.1." + Math.floor(Math.random() * 255)}) 56(84) bytes of data.</p>
          <p>64 bytes from {target}: icmp_seq=1 ttl=64 time={pingTimes[0]} ms</p>
          <p>64 bytes from {target}: icmp_seq=2 ttl=64 time={pingTimes[1]} ms</p>
          <p>64 bytes from {target}: icmp_seq=3 ttl=64 time={pingTimes[2]} ms</p>
          <p>64 bytes from {target}: icmp_seq=4 ttl=64 time={pingTimes[3]} ms</p>
          <p className="mt-1">
            --- {target} ping statistics ---<br />
            4 packets transmitted, 4 received, 0% packet loss, time 3005ms<br />
            rtt min/avg/max/mdev = {Math.min(...pingTimes.map(Number))}/{
              (pingTimes.reduce((a, b) => Number(a) + Number(b), 0) / 4).toFixed(2)
            }/{Math.max(...pingTimes.map(Number))}/1.45 ms
          </p>
        </div>
      );
    },
    
    boot: () => {
      playClickSound();
      const bootSequence = [
        { text: "Initializing system...", delay: 500 },
        { text: "BIOS Version 2.5.3 detected", delay: 400 },
        { text: "CPU: AMD Ryzen 7 5800X @ 3.8GHz", delay: 300 },
        { text: "Memory check: 16384MB OK", delay: 400 },
        { text: "Loading kernel...", delay: 600 },
        { text: "Starting services...", delay: 500 },
        { text: "Network interfaces... OK", delay: 300 },
        { text: "Security modules... OK", delay: 300 },
        { text: "Login services... OK", delay: 300 },
        { text: "System ready!", delay: 400 }
      ];
      
      // Add simulated boot sequence messages with delays
      setCommandHistory([]);
      let totalDelay = 0;
      
      bootSequence.forEach((item, index) => {
        totalDelay += item.delay;
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-green-400">{item.text}</p> 
          }]);
        }, totalDelay);
      });
      
      // Reset terminal after boot sequence
      setTimeout(() => {
        setCommandHistory(prev => [...prev, { 
          command: "",
          output: (
            <>
              <p className="text-cyber-accent mb-2">Welcome to the Terminal. Type <span className="text-cyber-gold font-mono">help</span> to see available commands.</p>
            </>
          )
        }]);
      }, totalDelay + 800);
      
      return <p className="blinking text-green-500">SYSTEM BOOTING...</p>;
    },
    
    osint: () => (
      <div className="space-y-2 my-2">
        <p className="text-yellow-400 text-lg">🔍 OSINT Toolkit</p>
        <div className="space-y-1 pl-4">
          <p><span className="text-cyber-purple">•</span> <span className="text-cyber-accent">Maltego</span> - Interactive data mining</p>
          <p><span className="text-cyber-purple">•</span> <span className="text-cyber-accent">Shodan</span> - Search engine for Internet-connected devices</p>
          <p><span className="text-cyber-purple">•</span> <span className="text-cyber-accent">theHarvester</span> - Email, subdomain and name harvester</p>
          <p><span className="text-cyber-purple">•</span> <span className="text-cyber-accent">Recon-ng</span> - Web reconnaissance framework</p>
          <p><span className="text-cyber-purple">•</span> <span className="text-cyber-accent">SpiderFoot</span> - Automation tool for OSINT</p>
        </div>
        <p className="text-sm opacity-70 mt-1">These tools should only be used ethically and legally.</p>
      </div>
    ),
    
    selfdestruct: () => {
      playClickSound();
      // Simulate self-destruct with countdown
      const countdownMessages = [
        { text: "⚠️ SELF-DESTRUCT SEQUENCE INITIATED ⚠️", delay: 500 },
        { text: "Countdown: 5...", delay: 1000 },
        { text: "Countdown: 4...", delay: 1000 },
        { text: "Countdown: 3...", delay: 1000 },
        { text: "Countdown: 2...", delay: 1000 },
        { text: "Countdown: 1...", delay: 1000 },
        { text: "🔥 BOOM! 🔥", delay: 500 }
      ];
      
      // Add simulated countdown messages with delays
      let totalDelay = 0;
      
      countdownMessages.forEach((item, index) => {
        totalDelay += item.delay;
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-red-500 font-bold">{item.text}</p> 
          }]);
          
          // Shake effect
          if (terminalRef.current) {
            terminalRef.current.style.transform = `translate(${Math.random() * 10 - 5}px, ${Math.random() * 10 - 5}px)`;
            setTimeout(() => {
              if (terminalRef.current) {
                terminalRef.current.style.transform = 'none';
              }
            }, 100);
          }
        }, totalDelay);
      });
      
      // Reset after sequence
      setTimeout(() => {
        window.location.reload();
      }, totalDelay + 1000);
      
      return <p className="blinking text-red-500 font-bold">⚠️ WARNING: SELF-DESTRUCT INITIATED ⚠️</p>;
    },
    
    scanme: () => {
      playClickSound();
      return (
        <div className="space-y-2 my-2">
          <p className="text-cyber-blue">Scanning website vulnerabilities...</p>
          <p className="text-green-400 mt-1">Scan complete! Results:</p>
          <ul className="space-y-1 pl-4">
            <li>- Open ports: 80 (HTTP), 443 (HTTPS)</li>
            <li>- Server: Nginx/1.18.0</li>
            <li>- Hidden endpoint: <span className="text-yellow-300">/secret-page</span></li>
            <li>- XSS vulnerabilities: 0</li>
            <li>- SQLi vulnerabilities: 0</li>
          </ul>
        </div>
      );
    },
    
    matrix: () => {
      playClickSound();
      setMatrixMode(!matrixMode);
      return <p className="text-green-400">Matrix mode {matrixMode ? "deactivated" : "activated"}</p>;
    },
    
    quiz: () => {
      return (
        <div className="space-y-2 my-2">
          <p className="text-cyber-accent text-lg">🧩 Cybersecurity Quiz</p>
          <p className="my-1">Question: What type of attack uses social engineering techniques to trick users into revealing sensitive information?</p>
          <div className="space-y-1 pl-4 mt-2">
            <p>A) <span className="text-cyber-purple cursor-pointer hover:text-cyber-accent" onClick={() => 
              setCommandHistory(prev => [...prev, { 
                command: "", 
                output: <p className="text-red-400">Incorrect! Try again.</p> 
              }])
            }>DDoS Attack</span></p>
            <p>B) <span className="text-cyber-purple cursor-pointer hover:text-cyber-accent" onClick={() => 
              setCommandHistory(prev => [...prev, { 
                command: "", 
                output: <p className="text-green-400">Correct! Phishing is a type of social engineering attack.</p> 
              }])
            }>Phishing</span></p>
            <p>C) <span className="text-cyber-purple cursor-pointer hover:text-cyber-accent" onClick={() => 
              setCommandHistory(prev => [...prev, { 
                command: "", 
                output: <p className="text-red-400">Incorrect! Try again.</p> 
              }])
            }>SQL Injection</span></p>
            <p>D) <span className="text-cyber-purple cursor-pointer hover:text-cyber-accent" onClick={() => 
              setCommandHistory(prev => [...prev, { 
                command: "", 
                output: <p className="text-red-400">Incorrect! Try again.</p> 
              }])
            }>Buffer Overflow</span></p>
          </div>
          <p className="text-sm text-gray-400 mt-2">(Click on an answer option to submit)</p>
        </div>
      );
    },
    
    levelup: () => {
      return (
        <div className="space-y-1 my-2">
          <p className="text-cyber-gold text-lg">🚀 LEVEL UP!</p>
          <p className="text-cyber-light">Hacking skills increased!</p>
          <div className="w-full bg-white/10 rounded-full h-2.5 my-2">
            <div 
              className="bg-gradient-to-r from-cyber-purple to-cyber-accent h-2.5 rounded-full"
              style={{ 
                width: '70%',
                animation: 'progressAnimation 1s ease-out' 
              }}
            ></div>
          </div>
          <p className="text-cyber-light">Terminal mastery: <span className="text-cyber-gold">EXPERT</span></p>
        </div>
      );
    },
    
    haxor: () => (
      <div className="space-y-1 my-1">
        <p className="text-green-400 font-mono">[+] Access attempt detected...</p>
        <p className="text-green-400 font-mono">[+] Bypassing security protocols...</p>
        <p className="text-green-400 font-mono">[+] Root access granted. Just kidding 😎</p>
      </div>
    ),
    
    fortune: () => (
      <p className="italic text-cyan-300 p-2 border border-dashed border-cyan-800 my-2">{getCyberQuote()}</p>
    ),
    
    recon: () => {
      playClickSound();
      const reconSteps = [
        "Gathering information...",
        "Analyzing network topology...",
        "Identifying potential attack vectors...",
        "Mapping system vulnerabilities...",
        "Reconnaissance complete!"
      ];
      
      // Add simulated recon messages with delays
      let totalDelay = 0;
      
      reconSteps.forEach((step, index) => {
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className={index === reconSteps.length - 1 ? "text-green-400" : "text-cyber-light"}>{step}</p> 
          }]);
        }, totalDelay);
        totalDelay += 500;
      });
      
      return <p className="text-cyber-blue">Starting reconnaissance operation...</p>;
    },
    
    decrypt: () => {
      // Toggle matrix mode
      playClickSound();
      setTerminalTheme(terminalTheme === "cyber" ? "matrix" : "cyber");
      return <p>Terminal decryption {terminalTheme === "cyber" ? "enabled" : "disabled"}</p>;
    },
    
    ctf: () => {
      playClickSound();
      setCtfActive(true);
      return (
        <div className="space-y-2 my-2">
          <p className="text-yellow-400 text-lg">🚩 CTF Challenge Initiated</p>
          <p>Find the hidden flag in this website. Hint: Check the source.</p>
          {/* Hidden flag in comment: kali_dada_c7f_m4573r_2025 */}
          <div className="mt-3">
            {!flagSubmitted ? (
              <div className="flex flex-col space-y-2">
                <p className="text-cyber-light">Enter the flag when you find it:</p>
                <div className="flex">
                  <input 
                    type="text" 
                    value={flagInput} 
                    onChange={(e) => setFlagInput(e.target.value)}
                    className="flex-1 bg-black/40 border border-cyber-accent/30 rounded-l px-3 py-1 text-white"
                    placeholder="FLAG{...}"
                  />
                  <button 
                    className="bg-cyber-accent/70 hover:bg-cyber-accent text-white px-3 py-1 rounded-r"
                    onClick={() => {
                      if (flagInput.toLowerCase() === "flag{kali_dada_c7f_m4573r_2025}") {
                        setCommandHistory(prev => [...prev, { 
                          command: "", 
                          output: <p className="text-green-400 font-bold">🎉 Congratulations! You found the correct flag!</p> 
                        }]);
                        setFlagSubmitted(true);
                      } else {
                        setCommandHistory(prev => [...prev, { 
                          command: "", 
                          output: <p className="text-red-400">Incorrect flag. Try again!</p> 
                        }]);
                      }
                    }}
                  >
                    Submit
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-green-400">Challenge completed!</p>
            )}
          </div>
        </div>
      );
    },
    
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
    
    motd: () => (
      <p className="text-cyber-accent font-bold my-2">Welcome to HackerVerse - Knowledge is your greatest exploit.</p>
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
                Welcome to the Terminal. Type <span className="text-cyber-gold font-mono">help</span> to see available commands.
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
      // Redirect to 404 page to simulate system destruction
      setTimeout(() => {
        navigate("/*");
      }, 2000);
      
      return (
        <div>
          <p className="text-red-500 font-bold">DANGER: System self-destruct initiated!</p>
          <p className="text-red-300">Deleting system files...</p>
          <p className="text-red-300 blinking">Critical error! System destabilizing...</p>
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
        <p className="text-yellow-500">Code injection attempted...</p>
        <p className="text-green-400">Firewall blocked malicious payload.</p>
        <p className="text-xs text-gray-400 mt-1">Nice try! This system is protected against injection attacks.</p>
      </div>
    ),
    
    man: (args: string) => (
      <div className="my-2">
        <p className="text-cyber-light">MANUAL: {args || "unknown"}</p>
        <p className="text-red-400 mt-1">No manual entry for {args || "unknown"}</p>
        <p className="text-xs text-gray-400 mt-2">This is just a simulation. Real manuals are not available.</p>
      </div>
    ),
    
    nuke: () => (
      <div className="my-2">
        <p className="text-red-500 font-bold">⚠️ NUCLEAR LAUNCH DETECTED ⚠️</p>
        <p className="text-yellow-400">Just kidding! That would be very bad...</p>
        <p className="text-gray-400 text-sm mt-1">Command aborted for obvious reasons.</p>
      </div>
    ),
    
    phish: () => (
      <div className="my-2">
        <p className="text-cyber-accent">Anti-Phishing Resources:</p>
        <ul className="space-y-1 pl-4 mt-2">
          <li>- Always verify the sender's email address</li>
          <li>- Check URLs before clicking links</li>
          <li>- Don't share sensitive information via email</li>
          <li>- Enable 2FA whenever possible</li>
          <li>- Use a password manager for strong, unique passwords</li>
        </ul>
      </div>
    ),
    
    uptime: () => {
      const now = new Date();
      const hours = Math.floor(Math.random() * 720); // Up to 30 days
      const minutes = Math.floor(Math.random() * 60);
      const seconds = Math.floor(Math.random() * 60);
      const load = [(Math.random() * 2).toFixed(2), (Math.random() * 1.5).toFixed(2), (Math.random() * 1).toFixed(2)];
      
      return (
        <div className="my-2 font-mono">
          <p>{now.toLocaleTimeString()} up {hours}:{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}, 1 user, load average: {load.join(', ')}</p>
        </div>
      );
    },
    
    "sudo apt update": () => {
      playClickSound();
      
      const updateSequence = [
        { text: "Reading package lists... Done", delay: 500 },
        { text: "Building dependency tree... Done", delay: 400 },
        { text: "Reading state information... Done", delay: 300 },
        { text: "Hit:1 http://kali.mirror.cyber.test/kali kali-rolling InRelease", delay: 200 },
        { text: "Get:2 http://security.kali.org/kali-security kali-security InRelease [30.6 kB]", delay: 300 },
        { text: "Get:3 http://packages.kali.org/kali main Release [35.4 kB]", delay: 200 },
        { text: "Fetched 66.0 kB in 2s (33.0 kB/s)", delay: 300 },
        { text: "Reading package lists... Done", delay: 200 },
        { text: "Building dependency tree... Done", delay: 300 },
        { text: "Reading state information... Done", delay: 200 },
        { text: "All packages are up to date.", delay: 400 }
      ];
      
      // Simulate update sequence with delays
      let totalDelay = 0;
      
      updateSequence.forEach((item, index) => {
        totalDelay += item.delay;
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-cyber-light font-mono">{item.text}</p> 
          }]);
        }, totalDelay);
      });
      
      return <p className="text-cyber-accent">Starting package updates...</p>;
    }
  };

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    
    // Handle autocomplete suggestions
    if (e.target.value.trim() !== "") {
      const filtered = availableCommands.filter(cmd => 
        cmd.startsWith(e.target.value.toLowerCase().trim())
      );
      
      if (filtered.length > 0 && filtered[0] !== e.target.value) {
        setSuggestions(filtered);
        setShowSuggestions(true);
      } else {
        setShowSuggestions(false);
      }
    } else {
      setShowSuggestions(false);
    }
  };
  
  // Handle command submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === "") return;
    
    // Handle 'clear' command specially for immediate feedback
    if (input.trim().toLowerCase() === "clear") {
      setCommandHistory([]);
      setInput("");
      setCommandsHistory(prev => [...prev, input]);
      setHistoryIndex(-1);
      return;
    }
    
    // Add to command history UI
    setCommandHistory(prev => [...prev, { command: input, output: null }]);
    
    // Add to commands history for up/down navigation
    setCommandsHistory(prev => [...prev, input]);
    setHistoryIndex(-1);
    
    // Process the command
    const [cmd, ...args] = input.trim().split(" ");
    const commandArgs = args.join(" ");
    
    // Find the command handler
    const commandFn = (commands as any)[cmd.toLowerCase()] || 
                     (commands as any)[input.trim().toLowerCase()];
    
    let output: React.ReactNode;
    
    if (commandFn) {
      // Execute the command with args if it accepts them
      if (args.length > 0 && typeof commandFn === "function") {
        output = commandFn(commandArgs);
      } else {
        output = commandFn();
      }
    } else {
      // Command not found
      output = <p className="text-red-400">Command not found: {cmd}</p>;
    }
    
    // Update the command history with output
    setCommandHistory(prev => {
      const newHistory = [...prev];
      newHistory[newHistory.length - 1].output = output;
      return newHistory;
    });
    
    // Clear input field and suggestions
    setInput("");
    setSuggestions([]);
    setShowSuggestions(false);
    
    // Scroll to bottom
    setTimeout(() => {
      if (terminalRef.current) {
        terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
      }
    }, 10);
  };
  
  // Handle Tab key for autocomplete
  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Tab for autocomplete
    if (e.key === "Tab") {
      e.preventDefault();
      
      if (suggestions.length > 0) {
        setInput(suggestions[0]);
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }
    
    // Up/Down arrow for command history
    if (e.key === "ArrowUp") {
      e.preventDefault();
      
      if (commandsHistory.length > 0) {
        // Calculate next history index (with wrap-around)
        const nextIndex = historyIndex < commandsHistory.length - 1 
          ? historyIndex + 1 
          : commandsHistory.length - 1;
        
        setHistoryIndex(nextIndex);
        setInput(commandsHistory[commandsHistory.length - 1 - nextIndex]);
      }
    }
    
    if (e.key === "ArrowDown") {
      e.preventDefault();
      
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(commandsHistory[commandsHistory.length - 1 - nextIndex]);
      } else if (historyIndex === 0) {
        // Clear input when reaching the bottom
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };
  
  // Focus input on terminal click
  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };
  
  // Set default welcome message on mount
  useEffect(() => {
    setCommandHistory([{
      command: "",
      output: (
        <>
          <p className="text-cyber-accent mb-2">Welcome to the Terminal. Type <span className="text-cyber-gold font-mono">help</span> to see available commands.</p>
        </>
      )
    }]);
  }, []);
  
  // Set cursor blink interval
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorBlink(prev => !prev);
    }, 500);
    
    return () => clearInterval(interval);
  }, []);
  
  // Reset flag input when CTF is deactivated
  useEffect(() => {
    if (!ctfActive) {
      setFlagInput("");
      setFlagSubmitted(false);
    }
  }, [ctfActive]);
  
  return (
    <div 
      className={`border-2 ${
        terminalTheme === "cyber" 
          ? "border-cyber-accent/30 bg-black/80" 
          : terminalTheme === "matrix" 
            ? "border-green-500/30 bg-black/80" 
            : "border-red-500/40 bg-black/80"
      } rounded-lg overflow-hidden relative`}
      onClick={focusInput}
    >
      {/* Terminal Header */}
      <div className={`flex justify-between items-center px-4 py-2 ${
        terminalTheme === "cyber" 
          ? "bg-gradient-to-r from-cyber-purple/20 via-cyber-accent/10 to-cyber-blue/20 border-b border-cyber-accent/20" 
          : terminalTheme === "matrix" 
            ? "bg-gradient-to-r from-green-900/30 to-green-500/20 border-b border-green-500/30" 
            : "bg-gradient-to-r from-red-900/30 to-red-500/20 border-b border-red-500/30"
      }`}>
        <div className="flex items-center gap-2">
          <TerminalIcon className={`w-4 h-4 ${
            terminalTheme === "cyber" 
              ? "text-cyber-accent" 
              : terminalTheme === "matrix" 
                ? "text-green-400" 
                : "text-red-400"
          }`} />
          <span className={`text-sm font-mono ${
            terminalTheme === "cyber" 
              ? "text-cyber-accent" 
              : terminalTheme === "matrix" 
                ? "text-green-400" 
                : "text-red-400"
          }`}>terminal@localhost:~</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
      </div>
      
      {/* Terminal Content */}
      <div 
        ref={terminalRef}
        className="p-4 h-[350px] overflow-y-auto text-sm font-mono text-cyber-light scrollbar-thin scrollbar-thumb-cyber-accent/20 scrollbar-track-transparent"
      >
        {/* Command History */}
        {commandHistory.map((item, index) => (
          <div key={index} className="mb-2">
            {item.command && (
              <div className="flex items-center gap-2 text-cyber-light">
                <span className={`${
                  terminalTheme === "cyber" 
                    ? "text-cyber-accent" 
                    : terminalTheme === "matrix" 
                      ? "text-green-400" 
                      : "text-red-400"
                }`}>$</span>
                <span>{item.command}</span>
              </div>
            )}
            {item.output && (
              <div className={`mt-1 ${item.isError ? "text-red-400" : ""}`}>
                {item.output}
              </div>
            )}
          </div>
        ))}
        
        {/* Input Line */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <span className={`${
            terminalTheme === "cyber" 
              ? "text-cyber-accent" 
              : terminalTheme === "matrix" 
                ? "text-green-400" 
                : "text-red-400"
          }`}>$</span>
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              className="w-full bg-transparent outline-none text-cyber-light caret-transparent"
              autoFocus
            />
            {/* Blinking cursor */}
            {cursorBlink && (
              <span className={`absolute top-0 left-[${input.length * 0.6}em] h-full w-2 ${
                terminalTheme === "cyber" 
                  ? "bg-cyber-accent/70" 
                  : terminalTheme === "matrix" 
                    ? "bg-green-500/70" 
                    : "bg-red-500/70"
              }`}></span>
            )}
            
            {/* Autocomplete suggestions */}
            {showSuggestions && (
              <div className="absolute top-full left-0 mt-1 bg-black/90 border border-cyber-accent/20 rounded p-2 z-10">
                <ul>
                  {suggestions.slice(0, 5).map((suggestion, i) => (
                    <li 
                      key={i} 
                      className={`cursor-pointer px-2 py-1 rounded hover:bg-cyber-accent/10 ${
                        i === 0 ? "text-cyber-accent" : "text-cyber-light"
                      }`}
                      onClick={() => {
                        setInput(suggestion);
                        setShowSuggestions(false);
                        inputRef.current?.focus();
                      }}
                    >
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </form>
      </div>
      
      {/* Matrix Canvas (Conditionally rendered) */}
      {matrixMode && (
        <canvas 
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30 z-0"
        />
      )}
    </div>
  );
};
