
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const TerminalInterface = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect to home page if someone tries to access the terminal
    navigate('/', { replace: true });
  }, [navigate]);
  
  return null;
};
