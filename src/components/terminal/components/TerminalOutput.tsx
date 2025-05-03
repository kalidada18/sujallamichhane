
import React from "react";
import { motion } from "framer-motion";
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
        <motion.div 
          key={index} 
          className="mb-2 leading-relaxed"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          {item.command && (
            <div className="flex items-center gap-2 text-cyber-light font-mono">
              <span className={getPromptStyle()}>{promptText}</span>
              <span className="opacity-90 hover:opacity-100 transition-opacity whitespace-pre-wrap break-words">
                {item.command}
              </span>
            </div>
          )}
          {item.output && (
            <motion.div 
              className={`mt-1 ${item.isError ? "text-red-400" : ""} whitespace-pre-wrap break-words`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {item.output}
            </motion.div>
          )}
        </motion.div>
      ))}
    </>
  );
};
