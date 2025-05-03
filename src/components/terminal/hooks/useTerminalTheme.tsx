
import { useState, useCallback } from "react";

export const useTerminalTheme = () => {
  // Default to the dark navy blue theme
  const [terminalTheme, setTerminalTheme] = useState<"cyber" | "matrix" | "alert">("cyber");
  const [matrixMode, setMatrixMode] = useState(false);
  const [alertMode, setAlertMode] = useState(false);
  
  // Using useCallback to avoid unnecessary re-renders
  const updateTheme = useCallback((theme: "cyber" | "matrix" | "alert") => {
    setTerminalTheme(theme);
    setMatrixMode(theme === "matrix");
    setAlertMode(theme === "alert");
  }, []);
  
  return {
    terminalTheme,
    setTerminalTheme: updateTheme,
    matrixMode,
    setMatrixMode,
    alertMode,
    setAlertMode
  };
};
