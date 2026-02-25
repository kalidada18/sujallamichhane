export const HeroBackground = () => {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90" />
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-48 sm:w-64 h-48 sm:h-64 rounded-full blur-[100px] animate-float-slow" style={{ background: 'hsl(var(--accent) / 0.2)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-64 h-48 sm:h-64 rounded-full blur-[100px] animate-drift" style={{ background: 'hsl(var(--gradient-mid) / 0.2)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 h-72 sm:h-96 rounded-full blur-[120px] animate-pulse-glow" style={{ background: 'hsl(var(--gradient-end) / 0.1)' }} />
      </div>
    </div>
  );
};
