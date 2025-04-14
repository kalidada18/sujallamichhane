
import React from "react";
import { CommandHandler } from "../utils/terminalCommands";

export const createContentCommands = (): Record<string, CommandHandler> => {
  const commands: Record<string, CommandHandler> = {
    man: (args: string) => (
      <div className="my-2">
        <p className="text-cyber-light">MANUAL: {args || "unknown"}</p>
        <p className="text-red-400 mt-1">No manual entry for {args || "unknown"}</p>
        <p className="text-xs text-gray-400 mt-2">This is just a simulation. Real manuals are not available.</p>
      </div>
    ),

    quiz: () => {
      return (
        <div className="space-y-2 my-2">
          <p className="text-cyber-accent text-lg">🧩 Cybersecurity Quiz</p>
          <p className="my-1">Question: What type of attack uses social engineering techniques to trick users into revealing sensitive information?</p>
          <div className="space-y-1 pl-4 mt-2">
            <p>A) <span className="text-cyber-purple cursor-pointer hover:text-cyber-accent" onClick={() => alert("Incorrect! Try again.")}>DDoS Attack</span></p>
            <p>B) <span className="text-cyber-purple cursor-pointer hover:text-cyber-accent" onClick={() => alert("Correct! Phishing is a type of social engineering attack.")}>Phishing</span></p>
            <p>C) <span className="text-cyber-purple cursor-pointer hover:text-cyber-accent" onClick={() => alert("Incorrect! Try again.")}>SQL Injection</span></p>
            <p>D) <span className="text-cyber-purple cursor-pointer hover:text-cyber-accent" onClick={() => alert("Incorrect! Try again.")}>Buffer Overflow</span></p>
          </div>
          <p className="text-sm text-gray-400 mt-2">(Click on an answer option to submit)</p>
        </div>
      );
    },

    levelup: () => {
      return (
        <div className="space-y-1 my-2">
          <p className="text-cyber-gold text-lg">🚀 LEVEL UP!</p>
          <p className="text-cyber-light">Hacking skills increased!</p>
          <div className="w-full bg-white/10 rounded-full h-2.5 my-2">
            <div 
              className="bg-gradient-to-r from-cyber-purple to-cyber-accent h-2.5 rounded-full"
              style={{ 
                width: '70%',
                animation: 'progressAnimation 1s ease-out' 
              }}
            ></div>
          </div>
          <p className="text-cyber-light">Terminal mastery: <span className="text-cyber-gold">EXPERT</span></p>
        </div>
      );
    },

    banner: () => (
      <pre className="text-cyber-accent text-xs sm:text-sm leading-tight my-2 font-mono">
{`
 ██ ▄█▀    ▄▄▄       ██▓     ██▓    
 ██▄█▒    ▒████▄    ▓██▒    ▓██▒    
▓████▄    ▒██  ▀█▄  ▒██░    ▒██░    
▓█   ▓██▒ ░██▄▄▄▄██ ▒██░    ▒██░    
▒██████▒▒  ▓█   ▓██▒░██████▒░██████▒
▒ ▒▓▒ ▒ ░  ▒▒   ▓▒█░░ ▒░▓  ░░ ▒░▓  ░
░ ░▒  ░ ░   ▒   ▒▒ ░░ ░ ▒  ░░ ░ ▒  ░
░  ░  ░     ░   ▒     ░ ░     ░ ░   
      ░         ░  ░    ░  ░    ░  ░
`}
      </pre>
    )
  };

  return commands;
};
