
import React from "react";
import { CommandHistory } from "../types";

interface TerminalOutputProps {
  commandHistory: CommandHistory[];
  terminalTheme: "cyber" | "matrix" | "alert";
}

export const TerminalOutput: React.FC<TerminalOutputProps> = ({ commandHistory, terminalTheme }) => {
  return (
    <>
      {commandHistory.map((item, index) => (
        <div key={index} className="mb-2">
          {item.command && (
            <div className="flex items-center gap-2 text-cyber-light">
              <span className={`${
                terminalTheme === "cyber" 
                  ? "text-cyber-accent" 
                  : terminalTheme === "matrix" 
                    ? "text-green-400" 
                    : "text-red-400"
              }`}>kali@kali:~$</span>
              <span>{item.command}</span>
            </div>
          )}
          {item.output && (
            <div className={`mt-1 ${item.isError ? "text-red-400" : ""}`}>
              {item.output}
            </div>
          )}
        </div>
      ))}
    </>
  );
};
