
import React from "react";
import { CommandHistory, CommandHandler, AsyncCommandHandler } from "../types";
import { playClickSound, getCyberQuote } from "../utils/terminalCommands";

// Import our refactored command modules
import { createNetworkSecurityCommands } from "./NetworkSecurityCommands";
import { createFingerprintCommand } from "./FingerprintCommand";
import { createOsintCommand } from "./OsintCommand";
import { createTraceCommand } from "./TraceCommand";
import { createCtfCommand } from "./CtfCommand";

// Main entry point that combines all security-related commands
export const createSecurityCommands = (
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>,
  setIsTracing: React.Dispatch<React.SetStateAction<boolean>>,
  isTracing: boolean,
  flagInput: string,
  setFlagInput: React.Dispatch<React.SetStateAction<string>>,
  setFlagSubmitted: React.Dispatch<React.SetStateAction<boolean>>,
  flagSubmitted: boolean,
  setCtfActive: React.Dispatch<React.SetStateAction<boolean>>
): Record<string, CommandHandler | AsyncCommandHandler> => {
  // Create individual command modules
  const networkCommands = createNetworkSecurityCommands();
  const fingerprintCommand = createFingerprintCommand(setCommandHistory);
  const osintCommand = createOsintCommand(setCommandHistory);
  const traceCommand = createTraceCommand(setCommandHistory, setIsTracing, isTracing);
  const ctfCommand = createCtfCommand(
    setCommandHistory, 
    setCtfActive, 
    flagInput, 
    setFlagInput, 
    setFlagSubmitted, 
    flagSubmitted
  );
  
  // Additional simple commands that didn't need refactoring
  const miscCommands: Record<string, CommandHandler> = {
    fortune: () => (
      <p className="italic text-cyan-300 p-2 border border-dashed border-cyan-800 my-2">{getCyberQuote()}</p>
    ),
    quote: () => miscCommands.fortune(),
  };
  
  // Combine all commands into a single object
  return {
    ...networkCommands,
    ...fingerprintCommand,
    ...osintCommand,
    ...traceCommand,
    ...ctfCommand,
    ...miscCommands
  };
};
