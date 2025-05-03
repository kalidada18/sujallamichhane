
import React from "react";
import { Terminal as TerminalIcon, RefreshCw } from "lucide-react";

interface TerminalHeaderProps {
  terminalTheme: "cyber" | "matrix" | "alert";
  onThemeToggle?: () => void;
}

export const TerminalHeader: React.FC<TerminalHeaderProps> = ({ 
  terminalTheme, 
  onThemeToggle 
}) => {
  return (
    <div className={`flex justify-between items-center px-4 py-2 ${
      terminalTheme === "cyber" 
        ? "bg-gradient-to-r from-[#071721]/90 to-[#0A2334]/90 border-b border-cyber-accent/30" 
        : terminalTheme === "matrix" 
          ? "bg-gradient-to-r from-green-900/80 to-black/80 border-b border-green-500/30" 
          : "bg-gradient-to-r from-red-900/80 to-black/80 border-b border-red-500/30"
    } backdrop-blur-sm`}>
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
      <div className="flex items-center gap-2">
        {onThemeToggle && (
          <RefreshCw 
            onClick={onThemeToggle}
            className={`w-3.5 h-3.5 cursor-pointer transition-all duration-300 hover:rotate-180 ${
              terminalTheme === "cyber" 
                ? "text-cyber-accent/70 hover:text-cyber-accent" 
                : terminalTheme === "matrix" 
                  ? "text-green-400/70 hover:text-green-400" 
                  : "text-red-400/70 hover:text-red-400"
            }`}
          />
        )}
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/90 hover:bg-red-500 transition-colors cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/90 hover:bg-yellow-500 transition-colors cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-green-500/90 hover:bg-green-500 transition-colors cursor-pointer" />
        </div>
      </div>
    </div>
  );
};
