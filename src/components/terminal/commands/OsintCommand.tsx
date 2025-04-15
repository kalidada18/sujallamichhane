
import React from "react";
import { CommandHistory, AsyncCommandHandler } from "../types";
import { generateOsintData } from "../utils/osintUtils";
import { playClickSound } from "../utils/terminalCommands";

export const createOsintCommand = (
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>
): Record<string, AsyncCommandHandler> => {
  return {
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
    }
  };
};
