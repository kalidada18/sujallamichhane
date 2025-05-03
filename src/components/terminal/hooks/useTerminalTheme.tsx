
import { useState } from "react";

export const useTerminalTheme = () => {
  const [terminalTheme, setTerminalTheme] = useState<"cyber" | "matrix" | "alert">("cyber");
  const [matrixMode, setMatrixMode] = useState(false);
  const [alertMode, setAlertMode] = useState(false);
  
  return {
    terminalTheme,
    setTerminalTheme,
    matrixMode,
    setMatrixMode,
    alertMode,
    setAlertMode
  };
};
