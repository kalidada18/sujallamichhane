
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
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
  
  // List of available commands for autocomplete
  const availableCommands = [
    "help", "whoami", "ls skills", "pwd", "cd", "cat flag.txt", "sudo", "echo", 
    "clear", "history", "nmap", "ping", "man", "boot", "osint", "selfdestruct",
    "scanme", "matrix", "quiz", "levelup", "haxor", "fortune", "recon", "banner", 
    "nmap me", "decrypt", "ctf", "sudo hack", "sudo make me a sandwich", "motd", 
    "payloads", "trace", "exploit me", "reboot", "sysinfo", "fingerprint", 
    "rm -rf /", "code red", "inject", "nuke", "phish", "uptime"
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
          <p><span className="text-cyber-purple font-mono">cd [dir]</span> - Change directory (simulated)</p>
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
    
    cd: (args: string) => (
      <p className="text-red-400">Access denied: Cannot change to directory '{args || ""}'</p>
    ),
    
    "cat flag.txt": () => (
      <div className="space-y-1 my-1">
        <p className="text-yellow-300 font-mono">----------- CTF FLAG -----------</p>
        <p className="text-green-400 font-mono">FLAG{h4ck3r_w12ard_2025}</p>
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
      setCommandHistory([]);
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
      return (
        <div className="space-y-2 my-2">
          <p className="text-yellow-400 text-lg">🚩 CTF Challenge Initiated</p>
          <p>Find the hidden flag in this website. Hint: Check the source.</p>
          <p className="text-xs opacity-70 hidden">FLAG: kali_dada_c7f_m4573r_2025</p>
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
      pwd: "Prints the current working directory.",
      cd: "Changes the current directory (simulated).",
      cat: "Concatenate and display file contents.",
      sudo: "Execute a command as the superuser.",
      echo: "Display a line of text.",
      clear: "Clears the terminal screen.",
      history: "Shows previously executed commands.",
      nmap: "Network exploration and security auditing utility.",
      ping: "Send ICMP ECHO_REQUEST to network hosts.",
      help: "Displays a list of available commands.",
      boot: "Simulates a system boot sequence.",
      osint: "Lists Open Source Intelligence tools.",
      matrix: "Toggles the Matrix-style animation in the background.",
      quiz: "Starts an interactive cybersecurity quiz.",
      fortune: "Displays a random cybersecurity quote.",
      recon: "Simulates a reconnaissance operation.",
      banner: "Displays the ASCII art banner.",
      ctf: "Initiates a Capture The Flag challenge.",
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
            Welcome to the Terminal. Type <span className="text-cyber-gold font-mono">help</span> to see available commands.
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

  // Handle key press for tab completion and history navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Tab key for autocomplete
    if (e.key === 'Tab') {
      e.preventDefault();
      
      // Find matching commands
      const matchingCommands = availableCommands.filter(cmd => 
        cmd.startsWith(input.toLowerCase())
      );
      
      if (matchingCommands.length === 1) {
        // If there's exactly one match, autocomplete it
        setInput(matchingCommands[0]);
        setSuggestions([]);
        setShowSuggestions(false);
      } else if (matchingCommands.length > 1) {
        // If there are multiple matches, show suggestions
        setSuggestions(matchingCommands);
        setShowSuggestions(true);
      }
    }
    
    // Up arrow for previous command
    else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandsHistory.length > 0 && historyIndex < commandsHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandsHistory[commandsHistory.length - 1 - newIndex]);
      }
    }
    
    // Down arrow for next command
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandsHistory[commandsHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
    
    // Escape key to hide suggestions
    else if (e.key === 'Escape') {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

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
    
    // Save command to history
    setCommandsHistory(prev => [...prev, trimmedInput]);
    setHistoryIndex(-1);
    
    // Process the command
    if (trimmedInput.startsWith('man ')) {
      // Handle man command separately
      const commandArg = trimmedInput.substring(4);
      const output = handleManCommand(commandArg);
      setCommandHistory([...commandHistory, { command: input, output }]);
    } else if (trimmedInput.startsWith('cd ')) {
      // Handle cd command with arguments
      const args = trimmedInput.substring(3);
      const output = commands.cd(args);
      setCommandHistory([...commandHistory, { command: input, output }]);
    } else if (trimmedInput.startsWith('echo ')) {
      // Handle echo command with arguments
      const args = input.substring(5); // Use non-trimmed/lowercased input to preserve case
      const output = commands.echo(args);
      setCommandHistory([...commandHistory, { command: input, output }]);
    } else if (trimmedInput.startsWith('nmap ') && !trimmedInput.startsWith('nmap me')) {
      // Handle nmap command with arguments
      const args = trimmedInput.substring(5);
      const output = commands.nmap(args);
      setCommandHistory([...commandHistory, { command: input, output }]);
    } else if (trimmedInput.startsWith('ping ')) {
      // Handle ping command with arguments
      const args = trimmedInput.substring(5);
      const output = commands.ping(args);
      setCommandHistory([...commandHistory, { command: input, output }]);
    } else {
      // Handle standard commands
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
    setSuggestions([]);
    setShowSuggestions(false);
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
              onKeyDown={handleKeyDown}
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
            
            {/* Autocomplete suggestions */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 top-full mt-1 bg-gray-900 border border-gray-700 rounded-md overflow-hidden z-50">
                {suggestions.map((suggestion, idx) => (
                  <div 
                    key={idx}
                    className="px-3 py-1 hover:bg-gray-800 cursor-pointer"
                    onClick={() => {
                      setInput(suggestion);
                      setSuggestions([]);
                      setShowSuggestions(false);
                      inputRef.current?.focus();
                    }}
                  >
                    {suggestion}
                  </div>
                ))}
              </div>
            )}
          </div>
        </form>
      </div>
      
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
        @keyframes progressAnimation {
          0% { width: 20%; }
          100% { width: 70%; }
        }
        `}
      </style>
    </motion.div>
  );
};
