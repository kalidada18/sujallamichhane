
import React from "react";
import { CommandHistory, CommandHandler } from "../types";
import { playClickSound } from "../utils/terminalCommands";

export const createCtfCommand = (
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>,
  setCtfActive: React.Dispatch<React.SetStateAction<boolean>>,
  flagInput: string,
  setFlagInput: React.Dispatch<React.SetStateAction<string>>,
  setFlagSubmitted: React.Dispatch<React.SetStateAction<boolean>>,
  flagSubmitted: boolean
): Record<string, CommandHandler> => {
  return {
    ctf: () => {
      playClickSound();
      setCtfActive(true);
      return (
        <div className="space-y-2 my-2">
          <p className="text-yellow-400 text-lg">🚩 CTF Challenge Initiated</p>
          <p>Find the hidden flag. Hint: Try running <span className="text-cyber-accent">dig TXT</span> on the domain.</p>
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
                      if (flagInput.toUpperCase() === "CTF{SUJAL_DNS_RECON_COMPLETE}") {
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
    }
  };
};
