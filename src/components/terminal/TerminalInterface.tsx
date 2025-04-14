
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TerminalHeader } from "./components/TerminalHeader";
import { TerminalOutput } from "./components/TerminalOutput";
import { TerminalInput } from "./components/TerminalInput";
import { useMatrixEffect } from "./hooks/useMatrixEffect";
import { useCursorBlink } from "./hooks/useCursorBlink";
import { useCommandHandler } from "./hooks/useCommandHandler";
import { CommandHistory } from "./types";
import { createTerminalCommands } from "./utils/terminalCommands";
import { createSystemCommands } from "./commands/SystemCommands";
import { createSecurityCommands } from "./commands/SecurityCommands";
import { createContentCommands } from "./commands/ContentCommands";

interface TerminalInterfaceProps {
  showCloseButton?: boolean;
}

export const TerminalInterface: React.FC<TerminalInterfaceProps> = ({ showCloseButton = true }) => {
  // State variables
  const [commandHistory, setCommandHistory] = useState<CommandHistory[]>([]);
  const [terminalTheme, setTerminalTheme] = useState<"cyber" | "matrix" | "alert">("cyber");
  const [matrixMode, setMatrixMode] = useState(false);
  const [alertMode, setAlertMode] = useState(false);
  const [ctfActive, setCtfActive] = useState(false);
  const [flagInput, setFlagInput] = useState("");
  const [flagSubmitted, setFlagSubmitted] = useState(false);
  const [isTracing, setIsTracing] = useState(false);
  
  // Refs
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Hooks
  const navigate = useNavigate();
  const cursorBlink = useCursorBlink();
  useMatrixEffect(canvasRef, matrixMode);
  
  // Create combined commands
  const basicCommands = createTerminalCommands(
    setCommandHistory, setMatrixMode, matrixMode, terminalRef, 
    setTerminalTheme, terminalTheme, setAlertMode, 
    [], setCtfActive, setFlagInput, flagInput, 
    setFlagSubmitted, flagSubmitted, setIsTracing, isTracing
  );
  
  const systemCommands = createSystemCommands(
    setCommandHistory, setMatrixMode, matrixMode, terminalRef,
    setTerminalTheme, terminalTheme, setAlertMode, navigate
  );
  
  const securityCommands = createSecurityCommands(
    setCommandHistory, setIsTracing, isTracing, 
    flagInput, setFlagInput, setFlagSubmitted, flagSubmitted, setCtfActive
  );
  
  const contentCommands = createContentCommands();
  
  // Combine all command handlers
  const allCommands = {
    ...basicCommands,
    ...systemCommands,
    ...securityCommands,
    ...contentCommands
  };
  
  // Command handling
  const {
    input,
    setInput,
    suggestions,
    showSuggestions,
    setShowSuggestions,
    handleInputChange,
    handleSubmit,
    handleKeyDown
  } = useCommandHandler(allCommands, setCommandHistory, terminalRef);
  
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
  
  // Clear the CTF state when inactive
  useEffect(() => {
    if (!ctfActive) {
      setFlagInput("");
      setFlagSubmitted(false);
    }
  }, [ctfActive]);
  
  return (
    <div 
      className={`border-2 ${
        terminalTheme === "cyber" 
          ? "border-cyber-accent/30 bg-black/80" 
          : terminalTheme === "matrix" 
            ? "border-green-500/30 bg-black/80" 
            : "border-red-500/40 bg-black/80"
      } rounded-lg overflow-hidden relative`}
      onClick={focusInput}
    >
      <TerminalHeader terminalTheme={terminalTheme} />
      
      <div 
        ref={terminalRef}
        className="p-4 h-[350px] overflow-y-auto text-sm font-mono text-cyber-light scrollbar-thin scrollbar-thumb-cyber-accent/20 scrollbar-track-transparent"
      >
        <TerminalOutput 
          commandHistory={commandHistory} 
          terminalTheme={terminalTheme}
        />
        
        <TerminalInput 
          input={input}
          onInputChange={handleInputChange}
          onKeyDown={handleKeyDown}
          terminalTheme={terminalTheme}
          cursorBlink={cursorBlink}
          inputRef={inputRef}
          showSuggestions={showSuggestions}
          suggestions={suggestions}
          setInput={setInput}
          setShowSuggestions={setShowSuggestions}
          onSubmit={handleSubmit}
        />
      </div>
      
      {matrixMode && (
        <canvas 
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30 z-0"
        />
      )}
    </div>
  );
};
