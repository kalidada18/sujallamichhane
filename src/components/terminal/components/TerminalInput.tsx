
import React from "react";

interface TerminalInputProps {
  input: string;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  terminalTheme: "cyber" | "matrix" | "alert";
  cursorBlink: boolean;
  inputRef: React.RefObject<HTMLInputElement>;
  showSuggestions: boolean;
  suggestions: string[];
  setInput: React.Dispatch<React.SetStateAction<string>>;
  setShowSuggestions: React.Dispatch<React.SetStateAction<boolean>>;
  onSubmit: (e: React.FormEvent) => void;
  isRoot?: boolean;
}

export const TerminalInput: React.FC<TerminalInputProps> = ({
  input,
  onInputChange,
  onKeyDown,
  terminalTheme,
  cursorBlink,
  inputRef,
  showSuggestions,
  suggestions,
  setInput,
  setShowSuggestions,
  onSubmit,
  isRoot = false
}) => {
  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2">
      <span className={`${
        terminalTheme === "cyber" 
          ? "text-cyber-accent" 
          : terminalTheme === "matrix" 
            ? "text-green-400" 
            : "text-red-400"
      }`}>{isRoot ? "root@portfolio:~#" : "kali@portfolio:~$"}</span>
      <div className="relative flex-1">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={onInputChange}
          onKeyDown={onKeyDown}
          className="w-full bg-transparent outline-none text-cyber-light caret-transparent"
          autoFocus
        />
        {cursorBlink && (
          <span className={`absolute top-0 left-[${input.length * 0.6}em] h-full w-2 ${
            terminalTheme === "cyber" 
              ? "bg-cyber-accent/70" 
              : terminalTheme === "matrix" 
                ? "bg-green-500/70" 
                : "bg-red-500/70"
          }`}></span>
        )}
        
        {showSuggestions && (
          <div className="absolute top-full left-0 mt-1 bg-black/90 border border-cyber-accent/20 rounded p-2 z-10">
            <ul>
              {suggestions.slice(0, 5).map((suggestion, i) => (
                <li 
                  key={i} 
                  className={`cursor-pointer px-2 py-1 rounded hover:bg-cyber-accent/10 ${
                    i === 0 ? "text-cyber-accent" : "text-cyber-light"
                  }`}
                  onClick={() => {
                    setInput(suggestion);
                    setShowSuggestions(false);
                    inputRef.current?.focus();
                  }}
                >
                  {suggestion}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </form>
  );
};
