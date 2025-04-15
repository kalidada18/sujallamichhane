
import React, { useState } from "react";
import { CommandHistory, BrowserFingerprint, DorkResult, AsyncCommandHandler } from "../types";
import { CommandHandler, playClickSound, getCyberQuote } from "../utils/terminalCommands";
import { motion } from "framer-motion";
import { simulateGoogleDorks, simulateDorkResults, getIpInfo } from "../utils/webScraper";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent } from "@/components/ui/sheet";

// Helper to get browser fingerprint information
const getBrowserFingerprint = async (): Promise<BrowserFingerprint> => {
  const userAgent = navigator.userAgent;
  
  // OS detection
  let os = "Unknown OS";
  if (userAgent.indexOf("Windows") !== -1) os = "Windows";
  else if (userAgent.indexOf("Mac") !== -1) os = "macOS";
  else if (userAgent.indexOf("Linux") !== -1) os = "Linux";
  else if (userAgent.indexOf("Android") !== -1) os = "Android";
  else if (userAgent.indexOf("iOS") !== -1 || userAgent.indexOf("iPhone") !== -1 || userAgent.indexOf("iPad") !== -1) os = "iOS";
  
  // More detailed OS version detection
  let osVersion = "";
  if (os === "Windows") {
    const winMatch = userAgent.match(/Windows NT (\d+\.\d+)/);
    if (winMatch) {
      const ntVersion = parseFloat(winMatch[1]);
      if (ntVersion === 10.0) osVersion = "10/11";
      else if (ntVersion === 6.3) osVersion = "8.1";
      else if (ntVersion === 6.2) osVersion = "8";
      else if (ntVersion === 6.1) osVersion = "7";
      else osVersion = winMatch[1];
    }
  } else if (os === "macOS") {
    const macMatch = userAgent.match(/Mac OS X (\d+[._]\d+)/);
    if (macMatch) {
      osVersion = macMatch[1].replace("_", ".");
    }
  } else if (os === "Android") {
    const androidMatch = userAgent.match(/Android (\d+(\.\d+)+)/);
    if (androidMatch) {
      osVersion = androidMatch[1];
    }
  } else if (os === "iOS") {
    const iosMatch = userAgent.match(/OS (\d+[._]\d+)/);
    if (iosMatch) {
      osVersion = iosMatch[1].replace("_", ".");
    }
  }
  
  // Browser detection with more precise versioning
  let browser = "Unknown Browser";
  let browserVersion = "";
  
  if (userAgent.indexOf("Firefox") !== -1) {
    browser = "Firefox";
    const match = userAgent.match(/Firefox\/([\d.]+)/);
    if (match) browserVersion = match[1];
  } else if (userAgent.indexOf("Edge") !== -1 || userAgent.indexOf("Edg") !== -1) {
    browser = "Edge";
    const match = userAgent.match(/Edge\/([\d.]+)/) || userAgent.match(/Edg\/([\d.]+)/);
    if (match) browserVersion = match[1];
  } else if (userAgent.indexOf("Chrome") !== -1) {
    browser = "Chrome";
    const match = userAgent.match(/Chrome\/([\d.]+)/);
    if (match) browserVersion = match[1];
  } else if (userAgent.indexOf("Safari") !== -1) {
    browser = "Safari";
    const match = userAgent.match(/Version\/([\d.]+)/);
    if (match) browserVersion = match[1];
  } else if (userAgent.indexOf("Opera") !== -1 || userAgent.indexOf("OPR") !== -1) {
    browser = "Opera";
    const match = userAgent.match(/OPR\/([\d.]+)/) || userAgent.match(/Opera\/([\d.]+)/);
    if (match) browserVersion = match[1];
  }
  
  // Screen size
  const screenSize = `${window.screen.width}x${window.screen.height}`;
  
  // Timezone
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  
  // Language
  const language = navigator.language || "en-US";
  
  // Device Type
  let deviceType = "Desktop";
  if (/Mobi|Android|iPhone|iPad|iPod/i.test(userAgent)) {
    deviceType = /iPad/i.test(userAgent) ? "Tablet" : "Mobile";
  }
  
  // Get Google Dork search terms
  const dorks = simulateGoogleDorks("admin");

  try {
    // Try to get IP information
    const ipInfo = await getIpInfo();
    
    return {
      os: osVersion ? `${os} ${osVersion}` : os,
      browser: `${browser}/${browserVersion}`,
      screenSize,
      timezone,
      language,
      deviceType,
      colorDepth: window.screen.colorDepth,
      pixelRatio: window.devicePixelRatio || 1,
      userAgent: navigator.userAgent,
      ipInfo,
      dorks
    };
  } catch (error) {
    console.error("Error getting IP info:", error);
    
    return {
      os: osVersion ? `${os} ${osVersion}` : os,
      browser: `${browser}/${browserVersion}`,
      screenSize,
      timezone,
      language,
      deviceType,
      colorDepth: window.screen.colorDepth,
      pixelRatio: window.devicePixelRatio || 1,
      userAgent: navigator.userAgent,
      dorks
    };
  }
};

// Random OSINT data generator - now enhanced with more realistic data
const generateOsintData = async (target: string) => {
  // Generate simulated OSINT results
  const socialResults = simulateDorkResults(target);
  
  // Get browser fingerprint
  const fingerprint = await getBrowserFingerprint();
  
  // Random breaches
  const breaches = [
    "HaveIBeenPwned", "Collection1", "Exploit.in", "LinkedIn2021", 
    "Adobe", "Dropbox", "Yahoo", "MyFitnessPal", "Canva"
  ];
  
  const numBreaches = Math.floor(Math.random() * 3) + 1; // 1-3 breaches
  const selectedBreaches = [];
  
  for (let i = 0; i < numBreaches; i++) {
    const randomIndex = Math.floor(Math.random() * breaches.length);
    selectedBreaches.push(breaches[randomIndex]);
    breaches.splice(randomIndex, 1);
  }

  // Locations (randomized or use real if available)
  let location = "Unknown";
  
  if (fingerprint.ipInfo?.city && fingerprint.ipInfo?.country) {
    location = `${fingerprint.ipInfo.city}, ${fingerprint.ipInfo.country}`;
  } else {
    const locations = [
      "New York, USA", "London, UK", "Tokyo, Japan", "Kathmandu, Nepal", 
      "Sydney, Australia", "Berlin, Germany", "San Francisco, USA", 
      "Toronto, Canada", "Mumbai, India", "Singapore"
    ];
    location = locations[Math.floor(Math.random() * locations.length)];
  }

  return {
    target,
    socials: socialResults,
    email: `${target}@example.com`,
    breaches: selectedBreaches,
    location,
    fingerprint
  };
};

export const createSecurityCommands = (
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>,
  setIsTracing: React.Dispatch<React.SetStateAction<boolean>>,
  isTracing: boolean,
  flagInput: string,
  setFlagInput: React.Dispatch<React.SetStateAction<string>>,
  setFlagSubmitted: React.Dispatch<React.SetStateAction<boolean>>,
  flagSubmitted: boolean,
  setCtfActive: React.Dispatch<React.SetStateAction<boolean>>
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

    trace: async (args?: string) => {
      if (isTracing) return <p className="text-yellow-400">Trace already in progress...</p>;
      
      setIsTracing(true);
      playClickSound();
      
      try {
        const ipInfo = await getIpInfo();
        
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
        
        if (ipInfo) {
          const ipResults = [
            { text: `IP Address: ${ipInfo.ip}`, delay: 1000 },
            { text: `Location: ${ipInfo.city || "Unknown"}, ${ipInfo.region || "Unknown"}, ${ipInfo.country || "Unknown"}`, delay: 1200 },
            { text: `ISP: ${ipInfo.org || "Unknown"}`, delay: 1000 },
            { text: `Timezone: ${ipInfo.timezone || "Unknown"}`, delay: 1000 },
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
        } else {
          setTimeout(() => {
            setCommandHistory(prev => [...prev, { 
              command: "", 
              output: <p className="text-red-400">Error tracing IP. Maybe you're using a VPN or connection is limited.</p> 
            }]);
            setIsTracing(false);
          }, totalDelay + 1000);
        }
      } catch (error) {
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-red-400">Error tracing IP: {String(error)}</p> 
          }]);
          setIsTracing(false);
        }, 2000);
      }
      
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

    fingerprint: async (args?: string) => {
      playClickSound();
      
      // Return the initial message immediately
      setTimeout(() => {
        setCommandHistory(prev => [...prev, { 
          command: "", 
          output: <p className="text-cyber-blue font-mono">kali@kali:~$ Running system fingerprint scan...</p> 
        }]);
      }, 0);
      
      try {
        const fingerprint = await getBrowserFingerprint();
        
        // Define scan steps with delays
        const scanSteps = [
          { 
            text: <div className="flex items-center space-x-2">
              <motion.div 
                className="h-4 w-4 bg-cyber-accent rounded-sm opacity-70"
                animate={{ 
                  opacity: [0.2, 1, 0.2],
                  scale: [0.95, 1.05, 0.95]
                }}
                transition={{ duration: 1, repeat: 2 }}
              />
              <p className="text-sm text-cyan-400 font-mono">Initializing scan...</p>
            </div>,
            delay: 500 
          },
          { 
            text: <div className="flex items-center space-x-2">
              <motion.div 
                className="h-4 w-4 bg-cyber-accent rounded-sm opacity-70"
                animate={{ 
                  opacity: [0.2, 1, 0.2],
                  scale: [0.95, 1.05, 0.95]
                }}
                transition={{ duration: 0.8, repeat: 2 }}
              />
              <p className="text-sm text-cyan-400 font-mono">Collecting browser data...</p>
            </div>,
            delay: 700 
          },
          { 
            text: <div className="flex items-center space-x-2">
              <motion.div 
                className="h-4 w-4 bg-cyber-accent rounded-sm opacity-70"
                animate={{ 
                  opacity: [0.2, 1, 0.2],
                  scale: [0.95, 1.05, 0.95]
                }}
                transition={{ duration: 0.8, repeat: 2 }}
              />
              <p className="text-sm text-cyan-400 font-mono">Running hardware enumeration...</p>
            </div>,
            delay: 600 
          },
          { 
            text: <div className="flex items-center space-x-2">
              <motion.div 
                className="h-4 w-4 bg-green-400 rounded-sm"
                animate={{ 
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 0.5, repeat: 3 }}
              />
              <p className="text-sm text-green-400 font-mono">Scan complete!</p>
            </div>,
            delay: 500 
          },
          { 
            text: <div className="mt-3 p-3 bg-black/30 border border-cyber-accent/20 rounded-md font-mono text-sm">
              <p className="text-cyber-accent text-base border-b border-cyber-accent/30 pb-1 mb-2">System Fingerprint Report</p>
              <div className="space-y-1.5">
                <p><span className="text-green-400">[+]</span> <span className="text-blue-400">OS:</span> {fingerprint.os}</p>
                <p><span className="text-green-400">[+]</span> <span className="text-blue-400">Browser:</span> {fingerprint.browser}</p>
                <p><span className="text-green-400">[+]</span> <span className="text-blue-400">Screen:</span> {fingerprint.screenSize} ({fingerprint.pixelRatio}x ratio)</p>
                <p><span className="text-green-400">[+]</span> <span className="text-blue-400">Color depth:</span> {fingerprint.colorDepth} bit</p>
                <p><span className="text-green-400">[+]</span> <span className="text-blue-400">Timezone:</span> {fingerprint.timezone}</p>
                <p><span className="text-green-400">[+]</span> <span className="text-blue-400">Language:</span> {fingerprint.language}</p>
                <p><span className="text-green-400">[+]</span> <span className="text-blue-400">Device type:</span> {fingerprint.deviceType}</p>
                {fingerprint.ipInfo && (
                  <>
                    <p><span className="text-green-400">[+]</span> <span className="text-blue-400">IP Address:</span> {fingerprint.ipInfo.ip}</p>
                    {fingerprint.ipInfo.city && fingerprint.ipInfo.country && (
                      <p><span className="text-green-400">[+]</span> <span className="text-blue-400">Location:</span> {fingerprint.ipInfo.city}, {fingerprint.ipInfo.country}</p>
                    )}
                    {fingerprint.ipInfo.org && (
                      <p><span className="text-green-400">[+]</span> <span className="text-blue-400">ISP:</span> {fingerprint.ipInfo.org}</p>
                    )}
                  </>
                )}
                <div className="mt-2 pt-2 border-t border-cyber-accent/30">
                  <p className="text-xs text-gray-500 break-all">User agent: {fingerprint.userAgent}</p>
                </div>
              </div>
            </div>,
            delay: 800 
          },
          { 
            text: <p className="text-green-400 text-sm mt-2">Fingerprint analysis complete. Access granted for user: guest-hacker</p>,
            delay: 600 
          },
        ];
        
        // Process each step with appropriate delay
        let totalDelay = 0;
        scanSteps.forEach((step, index) => {
          totalDelay += step.delay;
          setTimeout(() => {
            setCommandHistory(prev => [...prev, { 
              command: "", 
              output: step.text
            }]);
          }, totalDelay);
        });
      } catch (error) {
        console.error("Error during fingerprint scan:", error);
        
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-red-400">Error during scan: {String(error)}</p>
          }]);
        }, 2000);
      }
      
      // Return initial "scanning" message
      return (
        <div className="space-y-1 my-2">
          <p className="text-cyber-blue font-mono flicker-text">kali@kali:~$ Initializing system fingerprint scan...</p>
          <div className="flicker-element h-6 w-full opacity-0">
            <style>
              {`
                @keyframes flicker {
                  0% { opacity: 0.1; }
                  5% { opacity: 0.8; }
                  10% { opacity: 0.3; }
                  15% { opacity: 0.9; }
                  20% { opacity: 0.2; }
                  25% { opacity: 0.7; }
                  30% { opacity: 0.6; }
                  35% { opacity: 0.3; }
                  40% { opacity: 0.8; }
                  45% { opacity: 0.4; }
                  50% { opacity: 0.9; }
                  55% { opacity: 0.5; }
                  60% { opacity: 0.7; }
                  65% { opacity: 0.3; }
                  70% { opacity: 0.8; }
                  75% { opacity: 0.2; }
                  80% { opacity: 0.9; }
                  85% { opacity: 0.4; }
                  90% { opacity: 0.8; }
                  95% { opacity: 0.3; }
                  100% { opacity: 0.5; }
                }
                .flicker-element {
                  animation: flicker 1s infinite;
                }
                .flicker-text {
                  animation: flicker 2s infinite;
                }
              `}
            </style>
          </div>
        </div>
      );
    },

    osint: async (args: string) => {
      if (!args || args.trim() === "") {
        return <p className="text-yellow-400">Error: Please specify a target. Usage: osint &lt;target&gt;</p>;
      }
      
      const target = args.trim().toLowerCase();
      playClickSound();
      
      try {
        // Generate data about the target
        const osintData = await generateOsintData(target);
        
        // Simulate the scanning process with delays
        const scanSteps = [
          { text: `kali@kali:~$ Gathering intel on target: ${target}`, delay: 800 },
          { text: "Running Google dork queries...", delay: 1200 },
          { text: "Enumerating social profiles...", delay: 1500 },
          { 
            text: (
              <div className="pl-2 space-y-1 mb-2">
                {osintData.socials.map((social, idx) => (
                  <p key={idx}>
                    <span className="text-cyber-purple">{social.platform.padEnd(12, ' ')}</span>: 
                    <span className="text-cyber-accent ml-2">{social.url}</span>
                    <span className="text-xs ml-2 text-gray-400">({social.description || 'Found profile'})</span>
                  </p>
                ))}
              </div>
            ), 
            delay: 2000 
          },
          { text: `Email found: ${osintData.email}`, delay: 1200 },
          { text: `Breach alert: ${osintData.breaches.length} known breaches [${osintData.breaches.join(', ')}]`, delay: 1500 },
          { text: `Location info: ${osintData.location}`, delay: 1800 },
          { 
            text: `Device fingerprint: ${osintData.fingerprint.os}, ${osintData.fingerprint.browser}, ${osintData.fingerprint.screenSize}`, 
            delay: 1500 
          },
          { 
            text: (
              <div className="mt-2 border border-cyber-accent/20 rounded p-2 bg-black/30">
                <p className="text-cyber-accent mb-1">Google Dork Queries Used:</p>
                <div className="text-xs text-gray-400 space-y-1">
                  {osintData.fingerprint.dorks?.slice(0, 5).map((dork, idx) => (
                    <p key={idx}>{dork}</p>
                  ))}
                </div>
              </div>
            ),
            delay: 2000
          },
          { text: `Recon complete. Report saved to /tmp/osint-${target}.log`, delay: 1000 }
        ];
        
        let totalDelay = 0;
        
        scanSteps.forEach((step, index) => {
          totalDelay += step.delay;
          setTimeout(() => {
            setCommandHistory(prev => [...prev, { 
              command: "", 
              output: (
                <div className="text-cyber-light">
                  {index === 0 ? (
                    <p className="text-green-400">{step.text}</p>
                  ) : typeof step.text === 'string' ? (
                    <p>
                      <span className="text-green-400">[+]</span> {step.text}
                    </p>
                  ) : (
                    step.text
                  )}
                </div>
              )
            }]);
          }, totalDelay);
        });
      } catch (error) {
        console.error("Error during OSINT scan:", error);
        
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-red-400">Error during scan: {String(error)}</p>
          }]);
        }, 2000);
      }
      
      return (
        <p className="text-green-400">kali@kali:~$ Starting OSINT reconnaissance on target: {target}...</p>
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

    fortune: () => (
      <p className="italic text-cyan-300 p-2 border border-dashed border-cyan-800 my-2">{getCyberQuote()}</p>
    ),
    
    quote: () => commands.fortune(),

    recon: async () => {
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
