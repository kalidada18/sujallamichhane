
import { useState, useEffect } from 'react';

export const useCursorBlink = () => {
  const [cursorBlink, setCursorBlink] = useState(true);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorBlink(prev => !prev);
    }, 500);
    
    return () => clearInterval(interval);
  }, []);

  return cursorBlink;
};
