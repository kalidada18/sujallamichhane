
import React, { useRef, useEffect } from "react";
import { useMatrixEffect } from "../hooks/useMatrixEffect";

interface MatrixEffectProps {
  matrixMode: boolean;
}

export const MatrixEffect: React.FC<MatrixEffectProps> = ({ matrixMode }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Use the existing matrix effect hook with optimized rendering
  useMatrixEffect(canvasRef, matrixMode);
  
  if (!matrixMode) return null;
  
  return (
    <canvas 
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30 z-0"
      style={{
        willChange: 'transform',
        backfaceVisibility: 'hidden'
      }}
    />
  );
};
