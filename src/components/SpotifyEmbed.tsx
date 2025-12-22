import { useState } from 'react';
import { Music, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SpotifyEmbedProps {
  // Spotify embed URL - can be a track, album, or playlist
  // Example: https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh
  spotifyUrl?: string;
  // Compact mode shows just the mini player
  compact?: boolean;
}

const SpotifyEmbed = ({ 
  spotifyUrl = "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M",
  compact = true 
}: SpotifyEmbedProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Convert Spotify URL to embed URL
  const getEmbedUrl = (url: string) => {
    const regex = /spotify\.com\/(track|album|playlist|episode|show)\/([a-zA-Z0-9]+)/;
    const match = url.match(regex);
    if (match) {
      const [, type, id] = match;
      const height = compact ? '80' : '352';
      return `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`;
    }
    return null;
  };

  const embedUrl = getEmbedUrl(spotifyUrl);

  if (!embedUrl) return null;

  return (
    <>
      {/* Floating toggle button */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-[#1DB954] text-white shadow-lg hover:bg-[#1ed760] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:ring-offset-2 focus:ring-offset-background"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isExpanded ? "Close Spotify player" : "Open Spotify player"}
        aria-expanded={isExpanded}
      >
        <AnimatePresence mode="wait">
          {isExpanded ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6" />
            </motion.div>
          ) : (
            <motion.div
              key="music"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Music className="h-6 w-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Spotify player panel */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-20 right-6 z-40 w-[320px] sm:w-[380px] rounded-xl overflow-hidden shadow-2xl"
            role="dialog"
            aria-label="Spotify music player"
          >
            {/* Spotify iframe - full size like user's embed */}
            <iframe
              src={embedUrl}
              width="100%"
              height="352"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Spotify music player"
              aria-label="Spotify embedded player"
              style={{ borderRadius: '12px' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SpotifyEmbed;
