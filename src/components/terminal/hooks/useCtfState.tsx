
import { useState, useEffect } from "react";

export const useCtfState = () => {
  const [ctfActive, setCtfActive] = useState(false);
  const [flagInput, setFlagInput] = useState("");
  const [flagSubmitted, setFlagSubmitted] = useState(false);
  const [isTracing, setIsTracing] = useState(false);
  
  // Clear the CTF state when inactive
  useEffect(() => {
    if (!ctfActive) {
      setFlagInput("");
      setFlagSubmitted(false);
    }
  }, [ctfActive]);
  
  return {
    ctfActive,
    setCtfActive,
    flagInput,
    setFlagInput,
    flagSubmitted,
    setFlagSubmitted,
    isTracing,
    setIsTracing
  };
};
