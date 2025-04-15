
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TerminalHeader } from "./components/TerminalHeader";
import { TerminalOutput } from "./components/TerminalOutput";
import { TerminalInput } from "./components/TerminalInput";
import { useMatrixEffect } from "./hooks/useMatrixEffect";
import { useCursorBlink } from "./hooks/useCursorBlink";
import { useCommandHandler } from "./hooks/useCommandHandler";
import { CommandHistory } from "./types";
import { availableCommands } from "./utils/terminalCommands";
import { createBasicCommands } from "./commands/BasicCommands";
import { createSystemCommands } from "./commands/SystemCommands";
import { createSecurityCommands } from "./commands/SecurityCommands";
import { createContentCommands } from "./commands/ContentCommands";
import { createNetworkSecurityCommands } from "./commands/NetworkSecurityCommands";

interface TerminalInterfaceProps {
  showCloseButton?: boolean;
}

export const TerminalInterface: React.FC<TerminalInterfaceProps> = ({ showCloseButton = true }) => {
  // State variables
  const [commandHistory, setCommandHistory] = useState<CommandHistory[]>([]);
  const [commandsHistory, setCommandsHistory] = useState<string[]>([]);
  const [terminalTheme, setTerminalTheme] = useState<"cyber" | "matrix" | "alert">("cyber");
  const [matrixMode, setMatrixMode] = useState(false);
  const [alertMode, setAlertMode] = useState(false);
  const [ctfActive, setCtfActive] = useState(false);
  const [flagInput, setFlagInput] = useState("");
  const [flagSubmitted, setFlagSubmitted] = useState(false);
  const [isTracing, setIsTracing] = useState(false);
  // New state for root user functionality
  const [isRoot, setIsRoot] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);
  const [authPassword, setAuthPassword] = useState("");
  
  // Refs
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Hooks
  const navigate = useNavigate();
  const cursorBlink = useCursorBlink();
  useMatrixEffect(canvasRef, matrixMode);
  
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

  // Handle authentication
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (authPassword === "admin") {
      setIsRoot(true);
      setAuthRequired(false);
      setAuthPassword("");
      setCommandHistory(prev => [...prev, {
        command: "",
        output: <p className="text-green-500">Password accepted. Root access granted.</p>
      }]);
    } else {
      setAuthRequired(false);
      setAuthPassword("");
      setCommandHistory(prev => [...prev, {
        command: "",
        output: <p className="text-red-500">Authentication failed: Incorrect password</p>
      }]);
    }
  };

  // Update commandsHistory when commands are executed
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
  
  // Clear the CTF state when inactive
  useEffect(() => {
    if (!ctfActive) {
      setFlagInput("");
      setFlagSubmitted(false);
    }
  }, [ctfActive]);

  // Auto-scroll to bottom when new commands are added
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commandHistory]);
  
  return (
    <div 
      className={`border-2 ${
        terminalTheme === "cyber" 
          ? "border-cyber-accent/30 bg-black/90" 
          : terminalTheme === "matrix" 
            ? "border-green-500/30 bg-black/90" 
            : "border-red-500/40 bg-black/90"
      } rounded-lg overflow-hidden relative shadow-lg transition-all duration-300`}
      onClick={focusInput}
    >
      <TerminalHeader terminalTheme={terminalTheme} />
      
      <div 
        ref={terminalRef}
        className="p-4 h-[400px] md:h-[450px] overflow-y-auto text-sm font-mono text-cyber-light scrollbar-thin scrollbar-thumb-cyber-accent/20 scrollbar-track-transparent"
        style={{ 
          backgroundImage: "linear-gradient(rgba(18, 16, 16, 0.09) 50%, rgba(0, 0, 0, 0) 50%)",
          backgroundSize: "100% 4px",
          backgroundRepeat: "repeat"
        }}
      >
        <TerminalOutput 
          commandHistory={commandHistory} 
          terminalTheme={terminalTheme}
          isRoot={isRoot}
        />
        
        {authRequired ? (
          <form onSubmit={handleAuth} className="flex items-center gap-2">
            <span className="text-cyber-accent">[sudo] password for kali:</span>
            <div className="relative flex-1">
              <input
                type="password"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className="w-full bg-transparent outline-none text-cyber-light"
                autoFocus
              />
            </div>
          </form>
        ) : (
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
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(e);
              
              // Only call handleCommandSubmit if the input has content
              if (input.trim()) {
                handleCommandSubmit(input);
              }
            }}
            isRoot={isRoot}
          />
        )}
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
