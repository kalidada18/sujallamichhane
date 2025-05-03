
import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { TerminalOutput } from "./TerminalOutput";
import { TerminalInput } from "./TerminalInput";
import { AuthForm } from "./AuthForm";
import { CommandHistory } from "../types";

interface TerminalContentProps {
  terminalRef: React.RefObject<HTMLDivElement>;
  commandHistory: CommandHistory[];
  terminalTheme: "cyber" | "matrix" | "alert";
  isRoot: boolean;
  authRequired: boolean;
  authPassword: string;
  setAuthPassword: (password: string) => void;
  handleAuth: (e: React.FormEvent) => void;
  input: string;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  cursorBlink: boolean;
  inputRef: React.RefObject<HTMLInputElement>;
  showSuggestions: boolean;
  suggestions: string[];
  setInput: React.Dispatch<React.SetStateAction<string>>;
  setShowSuggestions: React.Dispatch<React.SetStateAction<boolean>>;
  onSubmit: (e: React.FormEvent) => void;
}

export const TerminalContent: React.FC<TerminalContentProps> = ({
  terminalRef,
  commandHistory,
  terminalTheme,
  isRoot,
  authRequired,
  authPassword,
  setAuthPassword,
  handleAuth,
  input,
  onInputChange,
  onKeyDown,
  cursorBlink,
  inputRef,
  showSuggestions,
  suggestions,
  setInput,
  setShowSuggestions,
  onSubmit,
}) => {
  // Auto-scroll to bottom when new commands are added
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commandHistory]);

  return (
    <motion.div 
      ref={terminalRef}
      className="p-4 h-[400px] md:h-[450px] overflow-y-auto text-sm font-mono text-cyber-light scrollbar-thin scrollbar-thumb-cyber-accent/20 scrollbar-track-transparent crt-effect"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ 
        backgroundImage: "linear-gradient(rgba(18, 16, 16, 0.09) 50%, rgba(0, 0, 0, 0) 50%)",
        backgroundSize: "100% 4px",
        backgroundRepeat: "repeat"
      }}
    >
      <div className="scan-line"></div>
      <TerminalOutput 
        commandHistory={commandHistory} 
        terminalTheme={terminalTheme}
        isRoot={isRoot}
      />
      
      {authRequired ? (
        <AuthForm 
          authPassword={authPassword}
          setAuthPassword={setAuthPassword}
          handleAuth={handleAuth}
        />
      ) : (
        <TerminalInput 
          input={input}
          onInputChange={onInputChange}
          onKeyDown={onKeyDown}
          terminalTheme={terminalTheme}
          cursorBlink={cursorBlink}
          inputRef={inputRef}
          showSuggestions={showSuggestions}
          suggestions={suggestions}
          setInput={setInput}
          setShowSuggestions={setShowSuggestions}
          onSubmit={onSubmit}
          isRoot={isRoot}
        />
      )}
    </motion.div>
  );
};
