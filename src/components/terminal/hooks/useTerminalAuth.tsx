
import { useState } from "react";
import { CommandHistory } from "../types";

export const useTerminalAuth = (
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>
) => {
  const [isRoot, setIsRoot] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);
  const [authPassword, setAuthPassword] = useState("");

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

  return {
    isRoot,
    setIsRoot,
    authRequired,
    setAuthRequired,
    authPassword,
    setAuthPassword,
    handleAuth,
  };
};
