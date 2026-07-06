const RedGlowBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Quiet red accent wash. GPU-cheap, static. */}
      <div
        className="absolute top-[12%] left-[58%] -translate-x-1/2 w-[620px] h-[620px] rounded-full opacity-[0.04]"
        style={{
          background: "radial-gradient(circle, hsl(var(--accent) / 0.6), transparent 70%)",
        }}
      />
    </div>
  );
};

export default RedGlowBackground;
