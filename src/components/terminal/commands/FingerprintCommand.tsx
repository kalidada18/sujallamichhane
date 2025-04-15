
import React from "react";
import { motion } from "framer-motion";
import { CommandHistory, AsyncCommandHandler } from "../types";
import { getBrowserFingerprint } from "../utils/fingerprintUtils";
import { playClickSound } from "../utils/terminalCommands";

export const createFingerprintCommand = (
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>
): Record<string, AsyncCommandHandler> => {
  return {
    fingerprint: async () => {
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
    }
  };
};
