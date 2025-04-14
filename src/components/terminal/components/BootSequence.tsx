
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

type BootSequenceProps = {
  onComplete: () => void;
};

export const BootSequence = ({ onComplete }: BootSequenceProps) => {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  // Blink the cursor
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Boot sequence messages - more realistic Kali Linux boot messages
  const bootMessages = [
    "Initializing system kernel...",
    "Loading core modules: network, crypto, filesystem...",
    "Checking system integrity...",
    "Establishing secure connection via SSH...",
    "Connection established to remote server.",
    "Loading Kali Linux 2025.1 terminal interface...",
    "Starting network services...",
    "Mounting encrypted volumes...",
    "Loading network interceptors...",
    "System ready. Access granted."
  ];

  // Simulate typing effect for each line
  const typeLine = (text: string, callback: () => void) => {
    let i = 0;
    setCurrentLine("");
    
    const typing = setInterval(() => {
      if (i < text.length) {
        setCurrentLine(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(typing);
        setLines(prev => [...prev, text]);
        setCurrentLine("");
        callback();
      }
    }, 20); // Faster typing speed
  };

  // Process boot sequence
  useEffect(() => {
    let currentIndex = 0;
    
    const processNextLine = () => {
      if (currentIndex < bootMessages.length) {
        const delay = Math.random() * 250 + 500; // Random delay between 500-750ms
        
        setTimeout(() => {
          typeLine(bootMessages[currentIndex], () => {
            currentIndex++;
            processNextLine();
          });
        }, delay);
      } else {
        // Boot sequence complete
        setTimeout(onComplete, 800);
      }
    };
    
    processNextLine();
  }, [onComplete]);

  return (
    <div className="font-mono text-sm text-cyber-light p-4 h-[350px] overflow-y-auto bg-black/90 border-2 border-cyber-accent/30 rounded-lg">
      <div className="text-cyber-accent mb-4">
        Kali@kali:~$ boot
      </div>
      {lines.map((line, index) => (
        <div key={index} className="mb-2 text-green-500">[+] {line}</div>
      ))}
      {currentLine && (
        <div className="mb-2 text-green-500 flex">
          [+] {currentLine}
          <span className={cn("ml-1 h-4 w-2 bg-green-500", cursorVisible ? "opacity-100" : "opacity-0")}>
            &nbsp;
          </span>
        </div>
      )}
    </div>
  );
};
