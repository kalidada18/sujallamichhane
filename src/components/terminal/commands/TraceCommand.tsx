
import React, { ReactElement } from "react";
import { CommandHistory, AsyncCommandHandler } from "../types";
import { getIpInfo } from "../utils/fingerprintUtils";
import { playClickSound } from "../utils/terminalCommands";

export const createTraceCommand = (
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>,
  setIsTracing: React.Dispatch<React.SetStateAction<boolean>>,
  isTracing: boolean
): Record<string, AsyncCommandHandler> => {
  return {
    trace: async () => {
      if (isTracing) return <p className="text-yellow-400">Trace already in progress...</p>;
      
      setIsTracing(true);
      playClickSound();
      
      try {
        const ipInfo = await getIpInfo();
        
        // Define a single trace sequence with no duplicates
        const traceSteps = [
          { text: "Initializing IP trace...", delay: 800 },
          { text: "Connecting to geolocation database...", delay: 1200 },
          { text: "Scanning network packets...", delay: 1000 },
          { text: "Bypassing firewall...", delay: 1500 },
          { text: "Fetching geolocation data...", delay: 1800 }
        ];
        
        let totalDelay = 0;
        
        // Process trace steps one by one with delays
        traceSteps.forEach((step, index) => {
          totalDelay += step.delay;
          setTimeout(() => {
            // Use a function to update state to ensure we're working with the most current state
            setCommandHistory(prev => {
              // Check if this message was already added to prevent duplicates
              const lastMessage = prev[prev.length - 1]?.output;
              // Safely check if the output is a React element with text content that matches
              const isTextMatching = isReactElementWithText(lastMessage, step.text);
              
              if (isTextMatching) {
                return prev;
              }
              return [...prev, { 
                command: "", 
                output: <p className="text-cyan-300 font-mono">{step.text}</p> 
              }];
            });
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
              setCommandHistory(prev => {
                // Check if this message was already added to prevent duplicates
                const lastMessage = prev[prev.length - 1]?.output;
                // Safely check if the output is a React element with text content that matches
                const isTextMatching = isReactElementWithText(lastMessage, result.text);
                
                if (isTextMatching) {
                  return prev;
                }
                return [...prev, { 
                  command: "", 
                  output: <p className={idx === ipResults.length - 1 ? "text-green-400 font-bold" : "text-green-300 font-mono"}>{result.text}</p> 
                }];
              });
              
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
    }
  };
};

// Helper function to safely check if a ReactNode is a React element with specific text content
function isReactElementWithText(node: React.ReactNode, text: string): boolean {
  // Check if the node is a React element
  if (React.isValidElement(node)) {
    // Access its props and children safely
    const element = node as ReactElement;
    // If it has children as a string, compare with the text
    if (typeof element.props.children === 'string') {
      return element.props.children === text;
    }
    
    // If children is an array, check if any element matches the text
    if (Array.isArray(element.props.children)) {
      return element.props.children.some(child => 
        typeof child === 'string' && child === text
      );
    }
  }
  return false;
}
