import { motion } from "framer-motion";

export const SpotifyWidget = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md mx-auto"
    >
      <p className="text-sm text-muted-foreground mb-3 text-center">
        🎧 Currently Vibing To
      </p>
      <div className="rounded-xl overflow-hidden border border-border bg-card/50">
        <iframe
          src="https://open.spotify.com/embed/track/6VObnIkLVruX4UVyxWhlqm?utm_source=generator&theme=0"
          width="100%"
          height="152"
          style={{ borderRadius: '12px' }}
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="Spotify Now Playing"
        />
      </div>
    </motion.div>
  );
};
