
import React from "react";
import { CommandHistory } from "../types";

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
  "sudo apt update", "quote", "osint johndoe", "osint target", "sudo su", "ls -la",
  "cat /etc/passwd", "cat /etc/hosts", "cat README.md", "ps aux", "uname -a",
  "df -h", "date", "cal", "cowsay", "figlet", "neofetch", "exit", "passwd",
  "touch", "mkdir", "sudo -i"
];

// Create terminal command factory function for basic commands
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
) => {
  // We'll import commands from separate files now
  // This is just a shell to maintain backward compatibility
  return {};
};
