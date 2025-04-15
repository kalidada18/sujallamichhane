
import React from "react";
import { Terminal as TerminalIcon } from "lucide-react";

interface TerminalHeaderProps {
  terminalTheme: "cyber" | "matrix" | "alert";
}

export const TerminalHeader: React.FC<TerminalHeaderProps> = ({ terminalTheme }) => {
  return (
    <div className={`flex justify-between items-center px-4 py-2 ${
      terminalTheme === "cyber" 
        ? "bg-gradient-to-r from-[#1A1F2C]/90 to-[#152238]/90 border-b border-cyber-accent/30" 
        : terminalTheme === "matrix" 
          ? "bg-gradient-to-r from-green-900/80 to-black/80 border-b border-green-500/30" 
          : "bg-gradient-to-r from-red-900/80 to-black/80 border-b border-red-500/30"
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
        <div className="w-3 h-3 rounded-full bg-red-500/90 hover:bg-red-500 transition-colors cursor-pointer" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/90 hover:bg-yellow-500 transition-colors cursor-pointer" />
        <div className="w-3 h-3 rounded-full bg-green-500/90 hover:bg-green-500 transition-colors cursor-pointer" />
      </div>
    </div>
  );
};
