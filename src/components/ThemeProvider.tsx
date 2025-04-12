// This file is now a placeholder to avoid breaking imports
import React from "react";

type Theme = "dark";

type ThemeContextType = {
  theme: Theme;
};

const ThemeContext = React.createContext<ThemeContextType>({ theme: "dark" });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeContext.Provider value={{ theme: "dark" }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return { theme: "dark" };
}
