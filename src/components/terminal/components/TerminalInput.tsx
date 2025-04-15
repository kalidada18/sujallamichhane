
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
  // Determine the text color and prompt based on theme and root status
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
    <form onSubmit={onSubmit} className="flex items-center gap-2 group">
      <span className={`${getPromptStyle()} group-hover:opacity-100 opacity-90 transition-opacity`}>{promptText}</span>
      <div className="relative flex-1">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={onInputChange}
          onKeyDown={onKeyDown}
          className="w-full bg-transparent outline-none text-cyber-light caret-transparent"
          autoFocus
          aria-label="Terminal input"
          spellCheck="false"
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
        />
        {cursorBlink && (
          <span 
            className={`absolute top-0 inline-block h-full w-2 ${
              terminalTheme === "cyber" 
                ? "bg-cyber-accent/70" 
                : terminalTheme === "matrix" 
                  ? "bg-green-500/70" 
                  : "bg-red-500/70"
            } animate-soft-pulse`}
            style={{ left: `${input.length * 0.6}em` }}
          ></span>
        )}
        
        {showSuggestions && (
          <div className="absolute top-full left-0 mt-1 bg-black/95 border border-cyber-accent/20 rounded p-2 z-10 shadow-lg backdrop-blur-sm">
            <ul>
              {suggestions.slice(0, 5).map((suggestion, i) => (
                <li 
                  key={i} 
                  className={`cursor-pointer px-2 py-1 rounded hover:bg-cyber-accent/20 ${
                    i === 0 ? "text-cyber-accent" : "text-cyber-light"
                  } transition-colors`}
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
