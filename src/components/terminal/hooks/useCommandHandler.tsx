
import { useState, useEffect, useCallback, useRef } from 'react';
import { CommandHistory, AsyncCommandHandler, CommandHandler } from '../types';
import { availableCommands } from '../utils/terminalCommands';

export const useCommandHandler = (
  commands: Record<string, CommandHandler | AsyncCommandHandler>,
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>,
  terminalRef: React.RefObject<HTMLDivElement>
) => {
  const [input, setInput] = useState("");
  const [commandsHistory, setCommandsHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const processingCommand = useRef(false); // Prevent multiple rapid executions

  // Optimized input change handler with debounce
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    
    if (e.target.value.trim() !== "") {
      // Filter commands that start with the input value
      const filtered = availableCommands.filter(cmd => 
        cmd.startsWith(e.target.value.toLowerCase().trim())
      );
      
      if (filtered.length > 0 && filtered[0] !== e.target.value) {
        setSuggestions(filtered);
        setShowSuggestions(true);
      } else {
        setShowSuggestions(false);
      }
    } else {
      setShowSuggestions(false);
    }
  };
  
  // Memoized submit handler to improve performance
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === "" || processingCommand.current) return;
    
    processingCommand.current = true;
    
    try {
      if (input.trim().toLowerCase() === "clear") {
        setCommandHistory([]);
        setInput("");
        setCommandsHistory(prev => [...prev, input]);
        setHistoryIndex(-1);
        processingCommand.current = false;
        return;
      }
      
      // Add command to history
      setCommandHistory(prev => [...prev, { command: input, output: null }]);
      setCommandsHistory(prev => [...prev, input]);
      setHistoryIndex(-1);
      
      const [cmd, ...args] = input.trim().split(" ");
      const commandArgs = args.join(" ");
      
      const commandFn = commands[cmd.toLowerCase()] || 
                       commands[input.trim().toLowerCase()];
      
      let output: React.ReactNode;
      
      if (commandFn) {
        try {
          if (args.length > 0 && typeof commandFn === "function") {
            output = await commandFn(commandArgs);
          } else {
            output = await commandFn();
          }
        } catch (error) {
          output = <p className="text-red-400">Error executing command: {String(error)}</p>;
        }
      } else {
        output = <p className="text-red-400">Command not found: {cmd}</p>;
      }
      
      // Update command output
      setCommandHistory(prev => {
        const newHistory = [...prev];
        if (newHistory.length > 0) {
          newHistory[newHistory.length - 1].output = output;
        }
        return newHistory;
      });
    } finally {
      // Clean up
      setInput("");
      setSuggestions([]);
      setShowSuggestions(false);
      processingCommand.current = false;
      
      // Scroll to bottom
      setTimeout(() => {
        if (terminalRef.current) {
          terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
      }, 10);
    }
  }, [input, commands, setCommandHistory, setCommandsHistory, terminalRef]);
  
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      e.preventDefault();
      
      if (suggestions.length > 0) {
        setInput(suggestions[0]);
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }
    
    if (e.key === "ArrowUp") {
      e.preventDefault();
      
      if (commandsHistory.length > 0) {
        const nextIndex = historyIndex < commandsHistory.length - 1 
          ? historyIndex + 1 
          : commandsHistory.length - 1;
        
        setHistoryIndex(nextIndex);
        setInput(commandsHistory[commandsHistory.length - 1 - nextIndex]);
      }
    }
    
    if (e.key === "ArrowDown") {
      e.preventDefault();
      
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(commandsHistory[commandsHistory.length - 1 - nextIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  }, [suggestions, commandsHistory, historyIndex]);

  // Add a window listener to focus terminal input when Alt+T is pressed
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 't') {
        e.preventDefault();
        // Find terminal input and focus it
        const terminalInput = document.querySelector('input[aria-label="Terminal input"]');
        if (terminalInput) {
          (terminalInput as HTMLElement).focus();
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return {
    input,
    setInput,
    commandsHistory,
    historyIndex,
    suggestions,
    showSuggestions,
    setShowSuggestions,
    handleInputChange,
    handleSubmit,
    handleKeyDown
  };
};
