
import { useState } from "react";

export const useTerminalTheme = () => {
  const [terminalTheme, setTerminalTheme] = useState<"cyber" | "matrix" | "alert">("cyber");
  const [matrixMode, setMatrixMode] = useState(false);
  const [alertMode, setAlertMode] = useState(false);

  const toggleTheme = () => {
    if (terminalTheme === "cyber") {
      setTerminalTheme("matrix");
      setMatrixMode(true);
      setAlertMode(false);
    } else if (terminalTheme === "matrix") {
      setTerminalTheme("alert");
      setMatrixMode(false);
      setAlertMode(true);
    } else {
      setTerminalTheme("cyber");
      setMatrixMode(false);
      setAlertMode(false);
    }
  };
  
  return {
    terminalTheme,
    setTerminalTheme,
    matrixMode,
    setMatrixMode,
    alertMode,
    setAlertMode,
    toggleTheme
  };
};
