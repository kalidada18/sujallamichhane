
import React from "react";
import { CommandHistory } from "../types";
import { CommandHandler, playClickSound, getCyberQuote } from "../utils/terminalCommands";
import { motion } from "framer-motion";

export const createSecurityCommands = (
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>,
  setIsTracing: React.Dispatch<React.SetStateAction<boolean>>,
  isTracing: boolean,
  flagInput: string,
  setFlagInput: React.Dispatch<React.SetStateAction<string>>,
  setFlagSubmitted: React.Dispatch<React.SetStateAction<boolean>>,
  flagSubmitted: boolean,
  setCtfActive: React.Dispatch<React.SetStateAction<boolean>>
): Record<string, CommandHandler> => {
  const commands: Record<string, CommandHandler> = {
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

    trace: () => {
      if (isTracing) return <p className="text-yellow-400">Trace already in progress...</p>;
      
      setIsTracing(true);
      playClickSound();
      
      const traceSteps = [
        { text: "Initializing IP trace...", delay: 800 },
        { text: "Connecting to geolocation database...", delay: 1200 },
        { text: "Scanning network packets...", delay: 1000 },
        { text: "Bypassing firewall...", delay: 1500 },
        { text: "Fetching geolocation data...", delay: 1800 }
      ];
      
      let totalDelay = 0;
      
      traceSteps.forEach((step, index) => {
        totalDelay += step.delay;
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-cyan-300 font-mono">{step.text}</p> 
          }]);
        }, totalDelay);
      });
      
      fetch('https://ipapi.co/json/')
        .then(response => response.json())
        .then(data => {
          const ipResults = [
            { text: `IP Address: ${data.ip}`, delay: 1000 },
            { text: `Location: ${data.city}, ${data.region}, ${data.country_name}`, delay: 1200 },
            { text: `ISP: ${data.org || "Unknown"}`, delay: 1000 },
            { text: "Target located. Just kidding! 😎", delay: 800 }
          ];
          
          let resultDelay = 0;
          ipResults.forEach((result, idx) => {
            resultDelay += result.delay;
            setTimeout(() => {
              setCommandHistory(prev => [...prev, { 
                command: "", 
                output: <p className={idx === ipResults.length - 1 ? "text-green-400 font-bold" : "text-green-300 font-mono"}>{result.text}</p> 
              }]);
              
              if (idx === ipResults.length - 1) {
                setIsTracing(false);
              }
            }, totalDelay + resultDelay);
          });
        })
        .catch(error => {
          console.error('Error fetching IP data:', error);
          setTimeout(() => {
            setCommandHistory(prev => [...prev, { 
              command: "", 
              output: <p className="text-red-400">Error tracing IP. Maybe you're using a VPN or connection is limited.</p> 
            }]);
            setIsTracing(false);
          }, totalDelay + 1000);
        });
      
      return <p className="text-cyan-400">Initiating IP trace sequence...</p>;
    },

    ctf: () => {
      playClickSound();
      setCtfActive(true);
      return (
        <div className="space-y-2 my-2">
          <p className="text-yellow-400 text-lg">🚩 CTF Challenge Initiated</p>
          <p>Find the hidden flag in this website. Hint: Check the source.</p>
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
    
    quote: () => commands.fortune(),

    recon: () => {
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
