const RedGlowBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Orb 1 - Top left, slow float */}
      <div
        className="absolute top-[10%] left-[15%] w-[280px] h-[280px] rounded-full blur-[120px] animate-float-slow opacity-[0.08] dark:opacity-[0.12]"
        style={{ background: 'radial-gradient(circle, hsl(0 78% 52%), transparent 70%)' }}
      />
      {/* Orb 2 - Top right, pulse */}
      <div
        className="absolute top-[20%] right-[10%] w-[250px] h-[250px] rounded-full blur-[110px] animate-pulse-glow opacity-[0.06] dark:opacity-[0.10]"
        style={{ background: 'radial-gradient(circle, hsl(350 80% 48%), transparent 70%)' }}
      />
      {/* Orb 3 - Center bottom, drift */}
      <div
        className="absolute bottom-[15%] left-[40%] w-[350px] h-[350px] rounded-full blur-[140px] animate-drift opacity-[0.07] dark:opacity-[0.11]"
        style={{ background: 'radial-gradient(circle, hsl(0 70% 40%), transparent 70%)' }}
      />
      {/* Orb 4 - Bottom left, gentle pulse */}
      <div
        className="absolute bottom-[30%] left-[5%] w-[200px] h-[200px] rounded-full blur-[100px] animate-pulse-glow opacity-[0.06] dark:opacity-[0.09]"
        style={{ background: 'radial-gradient(circle, hsl(10 85% 56%), transparent 70%)' }}
      />
    </div>
  );
};

export default RedGlowBackground;
