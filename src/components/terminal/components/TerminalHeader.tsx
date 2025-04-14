
import React from "react";
import { Terminal as TerminalIcon } from "lucide-react";

interface TerminalHeaderProps {
  terminalTheme: "cyber" | "matrix" | "alert";
}

export const TerminalHeader: React.FC<TerminalHeaderProps> = ({ terminalTheme }) => {
  return (
    <div className={`flex justify-between items-center px-4 py-2 ${
      terminalTheme === "cyber" 
        ? "bg-gradient-to-r from-cyber-purple/20 via-cyber-accent/10 to-cyber-blue/20 border-b border-cyber-accent/20" 
        : terminalTheme === "matrix" 
          ? "bg-gradient-to-r from-green-900/30 to-green-500/20 border-b border-green-500/30" 
          : "bg-gradient-to-r from-red-900/30 to-red-500/20 border-b border-red-500/30"
    }`}>
      <div className="flex items-center gap-2">
        <TerminalIcon className={`w-4 h-4 ${
          terminalTheme === "cyber" 
            ? "text-cyber-accent" 
            : terminalTheme === "matrix" 
              ? "text-green-400" 
              : "text-red-400"
        }`} />
        <span className={`text-sm font-mono ${
          terminalTheme === "cyber" 
            ? "text-cyber-accent" 
            : terminalTheme === "matrix" 
              ? "text-green-400" 
              : "text-red-400"
        }`}>terminal@localhost:~</span>
      </div>
      <div className="flex gap-1.5">
        <div className="w-3 h-3 rounded-full bg-red-500/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <div className="w-3 h-3 rounded-full bg-green-500/80" />
      </div>
    </div>
  );
};
