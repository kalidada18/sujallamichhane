
import React from "react";
import { CommandHandler } from "../types";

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
    ),
    
    // New Linux-style commands
    cowsay: (args: string) => (
      <pre className="text-xs sm:text-sm my-2 font-mono">
{`
 ${"-".repeat(args?.length + 2 || 20)}
< ${args || "Moo!"} >
 ${"-".repeat(args?.length + 2 || 20)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
`}
      </pre>
    ),
    
    "figlet": (args: string) => (
      <pre className="text-cyan-300 text-xs sm:text-sm my-2 font-mono leading-tight">
{args ? `
  _  _     _  _   
 | || |___| || |  
 | __ / _ \\ __ |  
 |_||_\\___/_||_|  
                  
` : `
  _____  _         _          _   
 |  ___|(_)  __ _ | |  ___  | |_ 
 | |_   | | / _\` || | / _ \\ | __|
 |  _|  | || (_| || ||  __/ | |_ 
 |_|    |_| \\__, ||_| \\___|  \\__|
             |___/               
`}
      </pre>
    ),
    
    date: () => {
      const now = new Date();
      return <p className="my-2 font-mono">{now.toString()}</p>;
    },
    
    cal: () => {
      const now = new Date();
      const month = now.toLocaleString('default', { month: 'long' });
      const year = now.getFullYear();
      
      return (
        <pre className="my-2 font-mono text-xs sm:text-sm">
{`     ${month} ${year}
Su Mo Tu We Th Fr Sa
    1  2  3  4  5  6
 7  8  9 10 11 12 13
14 15 16 17 18 19 20
21 22 23 24 25 26 27
28 29 30 31         
`}
        </pre>
      );
    },
    
    fortune: () => {
      const fortunes = [
        "You will meet a dark-eyed stranger with root access.",
        "The code you're debugging is working perfectly in production.",
        "Error 404: Fortune not found.",
        "A journey of a thousand miles begins with a single git commit.",
        "Don't worry about the bugs you know, worry about the ones you don't.",
        "The greatest risk is not taking one.",
        "Help! I'm trapped in a fortune cookie factory!",
        "Today is a good day to chmod 777. (But don't actually do that.)",
        "You laugh now, wait until you see the patch.",
        "When in doubt, ping out."
      ];
      
      return (
        <p className="my-2 italic text-cyan-200 px-3 py-1 border border-dashed border-cyan-700 rounded">
          {fortunes[Math.floor(Math.random() * fortunes.length)]}
        </p>
      );
    },
    
    neofetch: () => (
      <div className="my-2 flex gap-3">
        <pre className="text-green-500 text-xs">
{`       _,met$$$$$gg.
    ,g$$$$$$$$$$$$$$$P.
  ,g$$P"     """Y$$.".
 ,$$P'              \`$$$.
',$$P       ,ggs.     \`$$b:
\`d$$'     ,$P"'   .    $$$
 $$P      d$'     ,    $$P
 $$:      $$.   -    ,d$$'
 $$;      Y$b._   _,d$P'
 Y$$.    \`."\`"Y$$$$P"'
 \`$$b      "-.__
  \`Y$$
   \`Y$$.
     \`$$b.
       \`Y$$b.
          \`"Y$b._
              \`""""`}
        </pre>
        <div className="text-xs sm:text-sm">
          <p><span className="text-blue-400 font-bold">OS:</span> Kali Linux 2023.1</p>
          <p><span className="text-blue-400 font-bold">Host:</span> Portfolio Machine</p>
          <p><span className="text-blue-400 font-bold">Kernel:</span> 6.1.0-kali5-amd64</p>
          <p><span className="text-blue-400 font-bold">Uptime:</span> 2 days, 5 hours</p>
          <p><span className="text-blue-400 font-bold">Packages:</span> 2458 (dpkg)</p>
          <p><span className="text-blue-400 font-bold">Shell:</span> bash 5.2.15</p>
          <p><span className="text-blue-400 font-bold">Terminal:</span> portfolio-terminal</p>
          <p><span className="text-blue-400 font-bold">CPU:</span> AMD Ryzen 7 5800X (16)</p>
          <p><span className="text-blue-400 font-bold">Memory:</span> 4.2GiB / 16.0GiB</p>
        </div>
      </div>
    ),
  };

  return commands;
};
