
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { TerminalHeader } from "./components/TerminalHeader";
import { TerminalContent } from "./components/TerminalContent";
import { MatrixEffect } from "./components/MatrixEffect";
import { useCursorBlink } from "./hooks/useCursorBlink";
import { useCommandHandler } from "./hooks/useCommandHandler";
import { useCtfState } from "./hooks/useCtfState";
import { useTerminalTheme } from "./hooks/useTerminalTheme";
import { useTerminalAuth } from "./hooks/useTerminalAuth";
import { CommandHistory } from "./types";
import { createBasicCommands } from "./commands/BasicCommands";
import { createSystemCommands } from "./commands/SystemCommands";
import { createSecurityCommands } from "./commands/SecurityCommands";
import { createContentCommands } from "./commands/ContentCommands";
import { createNetworkSecurityCommands } from "./commands/NetworkSecurityCommands";

interface TerminalInterfaceProps {
  showCloseButton?: boolean;
}

export const TerminalInterface: React.FC<TerminalInterfaceProps> = ({ showCloseButton = true }) => {
  // Command history state
  const [commandHistory, setCommandHistory] = useState<CommandHistory[]>([]);
  const [commandsHistory, setCommandsHistory] = useState<string[]>([]);
  
  // Terminal theme hooks
  const { 
    terminalTheme, setTerminalTheme, 
    matrixMode, setMatrixMode, 
    alertMode, setAlertMode,
    toggleTheme 
  } = useTerminalTheme();
  
  // CTF related states
  const {
    ctfActive, setCtfActive,
    flagInput, setFlagInput,
    flagSubmitted, setFlagSubmitted,
    isTracing, setIsTracing
  } = useCtfState();
  
  // Authentication hook
  const { 
    isRoot, setIsRoot, 
    authRequired, setAuthRequired,
    authPassword, setAuthPassword,
    handleAuth 
  } = useTerminalAuth(setCommandHistory);
  
  // Refs
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Navigation and effects
  const navigate = useNavigate();
  const cursorBlink = useCursorBlink();
  
  // Create combined commands
  const basicCommands = createBasicCommands(setCommandHistory, commandsHistory, navigate);
  
  const systemCommands = createSystemCommands(
    setCommandHistory, setMatrixMode, matrixMode, terminalRef,
    setTerminalTheme, terminalTheme, setAlertMode, navigate,
    setIsRoot, isRoot
  );
  
  const securityCommands = createSecurityCommands(
    setCommandHistory, setIsTracing, isTracing, 
    flagInput, setFlagInput, setFlagSubmitted, flagSubmitted, setCtfActive
  );
  
  const contentCommands = createContentCommands();
  const networkCommands = createNetworkSecurityCommands();
  
  // Combine all command handlers
  const allCommands = {
    ...basicCommands,
    ...systemCommands,
    ...securityCommands,
    ...contentCommands,
    ...networkCommands
  };
  
  // Command handling
  const {
    input,
    setInput,
    suggestions,
    showSuggestions,
    setShowSuggestions,
    handleInputChange,
    handleKeyDown,
    handleSubmit
  } = useCommandHandler(allCommands, setCommandHistory, terminalRef);

  // Handle command submit function
  const handleCommandSubmit = (command: string) => {
    // Process special commands
    if (command.trim().toLowerCase() === "sudo su" && !isRoot) {
      setAuthRequired(true);
      return;
    }
    
    // Only add non-empty commands to history
    if (command.trim()) {
      setCommandsHistory(prev => [...prev, command]);
    }
  };
  
  // Focus input when clicking the terminal
  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };
  
  // Initial welcome message
  useEffect(() => {
    setCommandHistory([{
      command: "",
      output: (
        <>
          <p className="text-cyber-accent mb-2">Welcome to the Terminal. Type <span className="text-cyber-gold font-mono">help</span> to see available commands.</p>
        </>
      )
    }]);
  }, []);
  
  // Add a window listener to focus terminal input when Alt+T is pressed
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 't') {
        e.preventDefault();
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`border-2 ${
        terminalTheme === "cyber" 
          ? "border-cyber-accent/30 bg-black/95" 
          : terminalTheme === "matrix" 
            ? "border-green-500/30 bg-black/95" 
            : "border-red-500/40 bg-black/95"
      } rounded-lg overflow-hidden relative shadow-lg transition-all duration-300`}
      onClick={focusInput}
    >
      <TerminalHeader 
        terminalTheme={terminalTheme} 
        onThemeToggle={toggleTheme}  
      />
      
      <TerminalContent
        terminalRef={terminalRef}
        commandHistory={commandHistory}
        terminalTheme={terminalTheme}
        isRoot={isRoot}
        authRequired={authRequired}
        authPassword={authPassword}
        setAuthPassword={setAuthPassword}
        handleAuth={handleAuth}
        input={input}
        onInputChange={handleInputChange}
        onKeyDown={handleKeyDown}
        cursorBlink={cursorBlink}
        inputRef={inputRef}
        showSuggestions={showSuggestions}
        suggestions={suggestions}
        setInput={setInput}
        setShowSuggestions={setShowSuggestions}
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(e);
          
          // Only call handleCommandSubmit if the input has content
          if (input.trim()) {
            handleCommandSubmit(input);
          }
        }}
      />
      
      <MatrixEffect matrixMode={matrixMode} />
    </motion.div>
  );
};
