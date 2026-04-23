const RedGlowBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Primary orb */}
      <div
        className="absolute top-[15%] left-[55%] -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[200px] animate-pulse-glow opacity-[0.025] dark:opacity-[0.05]"
        style={{ background: 'radial-gradient(circle, hsl(0 78% 52%), transparent 70%)' }}
      />
      {/* Secondary subtle orb */}
      <div
        className="absolute bottom-[10%] left-[30%] w-[500px] h-[500px] rounded-full blur-[180px] animate-drift opacity-[0.015] dark:opacity-[0.03]"
        style={{ background: 'radial-gradient(circle, hsl(350 80% 48%), transparent 70%)' }}
      />
    </div>
  );
};

export default RedGlowBackground;
