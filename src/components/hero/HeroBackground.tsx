
export const HeroBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90" />
      <div className="absolute top-0 left-0 w-full h-full">
        {/* Reduced number of blur elements for better performance */}
        <div 
          className="absolute top-1/3 left-1/3 w-48 sm:w-56 h-48 sm:h-56 
                   bg-cyber-accent/15 rounded-full blur-[80px]" 
          style={{ animationDuration: '7s' }}
        />
        <div 
          className="absolute bottom-1/3 right-1/3 w-48 sm:w-56 h-48 sm:h-56 
                   bg-cyber-purple/15 rounded-full blur-[80px]" 
          style={{ animationDuration: '8s' }}
        />
      </div>
    </div>
  );
};
