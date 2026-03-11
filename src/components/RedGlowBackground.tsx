const RedGlowBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle single orb - very minimal */}
      <div
        className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[200px] animate-pulse-glow opacity-[0.03] dark:opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, hsl(0 78% 52%), transparent 70%)' }}
      />
    </div>
  );
};

export default RedGlowBackground;
