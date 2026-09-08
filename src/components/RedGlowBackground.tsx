const RedGlowBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Faint ruled file stock, static, GPU-cheap. */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 31px, hsl(var(--foreground) / 0.03) 31px 32px)",
        }}
      />
      {/* Manila corner-fold watermark, bottom right. */}
      <div
        className="absolute bottom-0 right-0 h-48 w-48 sm:h-72 sm:w-72"
        style={{
          clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
          background:
            "linear-gradient(to top left, hsl(var(--manila) / 0.05) 0%, hsl(var(--manila) / 0.03) 60%, transparent 61%)",
        }}
      />
    </div>
  );
};

export default RedGlowBackground;
