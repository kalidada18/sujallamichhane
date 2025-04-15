
import React from "react";
import { CommandHistory } from "../types";

interface TerminalOutputProps {
  commandHistory: CommandHistory[];
  terminalTheme: "cyber" | "matrix" | "alert";
  isRoot?: boolean;
}

export const TerminalOutput: React.FC<TerminalOutputProps> = ({ 
  commandHistory, 
  terminalTheme,
  isRoot = false
}) => {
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
              }`}>{isRoot ? "root@portfolio:~#" : "kali@portfolio:~$"}</span>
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
