const RedGlowBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Static, GPU-cheap gradient wash — no animated blurs (perf) */}
      <div
        className="absolute top-[15%] left-[55%] -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-[0.03] dark:opacity-[0.05]"
        style={{
          background: 'radial-gradient(circle, hsl(0 78% 52% / 0.6), transparent 70%)',
          willChange: 'auto',
        }}
      />
    </div>
  );
};

export default RedGlowBackground;
