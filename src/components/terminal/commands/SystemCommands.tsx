
import React from "react";
import { CommandHistory } from "../types";
import { CommandHandler, playClickSound } from "../utils/terminalCommands";

export const createSystemCommands = (
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>,
  setMatrixMode: React.Dispatch<React.SetStateAction<boolean>>,
  matrixMode: boolean,
  terminalRef: React.RefObject<HTMLDivElement>,
  setTerminalTheme: React.Dispatch<React.SetStateAction<"cyber" | "matrix" | "alert">>,
  terminalTheme: string,
  setAlertMode: React.Dispatch<React.SetStateAction<boolean>>,
  navigate: (path: string) => void
): Record<string, CommandHandler> => {
  const commands: Record<string, CommandHandler> = {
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

    uptime: () => {
      const now = new Date();
      const hours = Math.floor(Math.random() * 720);
      const minutes = Math.floor(Math.random() * 60);
      const seconds = Math.floor(Math.random() * 60);
      const load = [(Math.random() * 2).toFixed(2), (Math.random() * 1.5).toFixed(2), (Math.random() * 1).toFixed(2)];
      
      return (
        <div className="my-2 font-mono">
          <p>{now.toLocaleTimeString()} up {hours}:{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}, 1 user, load average: {load.join(', ')}</p>
        </div>
      );
    },

    reboot: () => {
      playClickSound();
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

    decrypt: () => {
      playClickSound();
      setTerminalTheme(terminalTheme === "cyber" ? "matrix" : "cyber");
      return <p>Terminal decryption {terminalTheme === "cyber" ? "enabled" : "disabled"}</p>;
    },

    "code red": () => {
      playClickSound();
      setTerminalTheme("alert");
      setAlertMode(true);
      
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

    "sudo apt update": () => {
      playClickSound();
      
      const updateSequence = [
        { text: "Reading package lists... Done", delay: 500 },
        { text: "Building dependency tree... Done", delay: 400 },
        { text: "Reading state information... Done", delay: 300 },
        { text: "Hit:1 http://kali.mirror.cyber.test/kali kali-rolling InRelease", delay: 200 },
        { text: "Get:2 http://security.kali.org/kali-security kali-security InRelease [30.6 kB]", delay: 300 },
        { text: "Get:3 http://packages.kali.org/kali main Release [35.4 kB]", delay: 200 },
        { text: "Fetched 66.0 kB in 2s (33.0 kB/s)", delay: 300 },
        { text: "Reading package lists... Done", delay: 200 },
        { text: "Building dependency tree... Done", delay: 300 },
        { text: "Reading state information... Done", delay: 200 },
        { text: "All packages are up to date.", delay: 400 }
      ];
      
      let totalDelay = 0;
      
      updateSequence.forEach((item, index) => {
        totalDelay += item.delay;
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-cyber-light font-mono">{item.text}</p> 
          }]);
        }, totalDelay);
      });
      
      return <p className="text-cyber-accent">Starting package updates...</p>;
    },

    "rm -rf /": () => {
      playClickSound();
      setTimeout(() => {
        navigate("/*");
      }, 2000);
      
      return (
        <div>
          <p className="text-red-500 font-bold">DANGER: System self-destruct initiated!</p>
          <p className="text-red-300">Deleting system files...</p>
          <p className="text-red-300 blinking">Critical error! System destabilizing...</p>
        </div>
      );
    },

    selfdestruct: () => {
      playClickSound();
      const countdownMessages = [
        { text: "⚠️ SELF-DESTRUCT SEQUENCE INITIATED ⚠️", delay: 500 },
        { text: "Countdown: 5...", delay: 1000 },
        { text: "Countdown: 4...", delay: 1000 },
        { text: "Countdown: 3...", delay: 1000 },
        { text: "Countdown: 2...", delay: 1000 },
        { text: "Countdown: 1...", delay: 1000 },
        { text: "🔥 BOOM! 🔥", delay: 500 }
      ];
      
      let totalDelay = 0;
      
      countdownMessages.forEach((item, index) => {
        totalDelay += item.delay;
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-red-500 font-bold">{item.text}</p> 
          }]);
          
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
      
      setTimeout(() => {
        window.location.reload();
      }, totalDelay + 1000);
      
      return <p className="blinking text-red-500 font-bold">⚠️ WARNING: SELF-DESTRUCT INITIATED ⚠️</p>;
    },

    matrix: () => {
      playClickSound();
      setMatrixMode(!matrixMode);
      return <p className="text-green-400">Matrix mode {matrixMode ? "deactivated" : "activated"}</p>;
    }
  };

  return commands;
};
