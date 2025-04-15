
import React from "react";
import { CommandHistory, CommandHandler, AsyncCommandHandler } from "../types";
import { playClickSound } from "../utils/terminalCommands";

// Basic network security commands
export const createNetworkSecurityCommands = (
  setCommandHistory?: React.Dispatch<React.SetStateAction<CommandHistory[]>>
): Record<string, CommandHandler | AsyncCommandHandler> => {
  const commands: Record<string, CommandHandler | AsyncCommandHandler> = {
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

    haxor: () => (
      <div className="space-y-1 my-1">
        <p className="text-green-400 font-mono">[+] Access attempt detected...</p>
        <p className="text-green-400 font-mono">[+] Bypassing security protocols...</p>
        <p className="text-green-400 font-mono">[+] Root access granted. Just kidding 😎</p>
      </div>
    ),

    recon: async () => {
      if (!setCommandHistory) {
        return <p className="text-cyan-400">Initiating IP trace sequence...</p>;
      }
      
      playClickSound();
      const reconSteps = [
        "Gathering information...",
        "Analyzing network topology...",
        "Identifying potential attack vectors...",
        "Mapping system vulnerabilities...",
        "Reconnaissance complete!"
      ];
      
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

    inject: () => (
      <div className="my-2">
        <p className="text-yellow-500">Code injection attempted...</p>
        <p className="text-green-400">Firewall blocked malicious payload.</p>
        <p className="text-xs text-gray-400 mt-1">Nice try! This system is protected against injection attacks.</p>
      </div>
    ),

    "exploit me": () => (
      <p className="text-blue-400">Nice try. I'm fully patched. 🛡️</p>
    ),

    nuke: () => (
      <div className="my-2">
        <p className="text-red-500 font-bold">⚠️ NUCLEAR LAUNCH DETECTED ⚠️</p>
        <p className="text-yellow-400">Just kidding! That would be very bad...</p>
        <p className="text-gray-400 text-sm mt-1">Command aborted for obvious reasons.</p>
      </div>
    ),
  };

  return commands;
};
