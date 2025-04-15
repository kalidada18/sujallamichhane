
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { CommandHistory, AsyncCommandHandler } from "../types";

// Function to simulate a click sound (placeholder - no actual sound implemented)
export const playClickSound = () => {
  // This would play a sound in a real implementation
  console.log("Click sound effect would play here");
};

// Skills and tools for ls skills command
export const skills = [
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

// Generate cybersecurity quotes
export const getCyberQuote = () => {
  const quotes = [
    "Hacking is not about breaking things. It's about understanding them. - Unknown",
    "Security is not a product, but a process. - Bruce Schneier",
    "The quieter you become, the more you are able to hear. - Kali Linux slogan",
    "If you spend more on coffee than on IT security, you will be hacked. - Richard Clarke",
    "Only amateurs attack machines; professionals target people. - Bruce Schneier",
    "There is no patch for human stupidity. - Kevin Mitnick",
    "Hackers don't break systems. They break assumptions. - Mudge",
    "The best defense is a good offense. - Sun Tzu, used by Red Teamers everywhere",
    "Think like a hacker to secure like a pro. - Anonymous",
    "Information is the oxygen of the modern age. - Ronald Reagan"
  ];
  return quotes[Math.floor(Math.random() * quotes.length)];
};

// Available commands for autocomplete
export const availableCommands = [
  "help", "whoami", "ls skills", "pwd", "cd", "cat flag.txt", "sudo", "echo", 
  "clear", "history", "nmap", "ping", "man", "boot", "osint", "selfdestruct",
  "scanme", "matrix", "quiz", "levelup", "haxor", "fortune", "recon", "banner", 
  "nmap me", "decrypt", "ctf", "sudo hack", "sudo make me a sandwich", "motd", 
  "payloads", "trace", "exploit me", "reboot", "sysinfo", "fingerprint", 
  "rm -rf /", "code red", "inject", "nuke", "phish", "uptime", "cd projects",
  "cd skills", "cd tools", "cd education", "cd terminal", "cd contact", "cd home",
  "sudo apt update", "quote", "osint johndoe", "osint target"
];

// Type for command handlers
export type CommandHandler = (args?: string) => React.ReactNode;
export type CommandHandlers = Record<string, CommandHandler | AsyncCommandHandler>;

// Create individual terminal commands
export const createTerminalCommands = (
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>,
  setMatrixMode: React.Dispatch<React.SetStateAction<boolean>>,
  matrixMode: boolean,
  terminalRef: React.RefObject<HTMLDivElement>,
  setTerminalTheme: React.Dispatch<React.SetStateAction<"cyber" | "matrix" | "alert">>,
  terminalTheme: string,
  setAlertMode: React.Dispatch<React.SetStateAction<boolean>>,
  commandsHistory: string[],
  setCtfActive: React.Dispatch<React.SetStateAction<boolean>>,
  setFlagInput: React.Dispatch<React.SetStateAction<string>>,
  flagInput: string,
  setFlagSubmitted: React.Dispatch<React.SetStateAction<boolean>>,
  flagSubmitted: boolean,
  setIsTracing: React.Dispatch<React.SetStateAction<boolean>>,
  isTracing: boolean
): CommandHandlers => {
  const navigate = useNavigate();

  const commands: CommandHandlers = {
    help: () => (
      <div className="space-y-1 my-1">
        <p className="text-cyber-accent">kali@kali:~$ Available commands:</p>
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
          <p><span className="text-cyber-purple font-mono">osint [target]</span> - Perform OSINT scan</p>
          <p><span className="text-cyber-purple font-mono">selfdestruct</span> - Fun countdown</p>
          <p><span className="text-cyber-purple font-mono">scanme</span> - Secret scan</p>
          <p><span className="text-cyber-purple font-mono">matrix</span> - Matrix animation</p>
          <p><span className="text-cyber-purple font-mono">quiz</span> - Cybersecurity quiz</p>
          <p><span className="text-cyber-purple font-mono">levelup</span> - Boost skills</p>
          <p><span className="text-cyber-purple font-mono">fingerprint</span> - System fingerprint</p>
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
  };

  return commands;
};
