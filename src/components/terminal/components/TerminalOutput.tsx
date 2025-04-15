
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
  const getPromptStyle = () => {
    if (terminalTheme === "cyber") {
      return isRoot ? "text-red-400" : "text-cyber-accent";
    } else if (terminalTheme === "matrix") {
      return isRoot ? "text-red-400" : "text-green-400";
    } else {
      return isRoot ? "text-red-400" : "text-red-400";
    }
  };

  const promptText = isRoot ? "root@portfolio:~#" : "kali@portfolio:~$";

  return (
    <>
      {commandHistory.map((item, index) => (
        <div key={index} className="mb-2 leading-relaxed">
          {item.command && (
            <div className="flex items-center gap-2 text-cyber-light font-mono">
              <span className={getPromptStyle()}>{promptText}</span>
              <span className="opacity-90 hover:opacity-100 transition-opacity whitespace-pre-wrap break-words">
                {item.command}
              </span>
            </div>
          )}
          {item.output && (
            <div className={`mt-1 ${item.isError ? "text-red-400" : ""} whitespace-pre-wrap break-words`}>
              {item.output}
            </div>
          )}
        </div>
      ))}
    </>
  );
};
