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
  const [isLoaded, setIsLoaded] = useState(false);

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
            className="fixed bottom-20 right-6 z-40 w-[320px] sm:w-[380px] rounded-xl overflow-hidden shadow-2xl border border-border/50 bg-card"
            role="dialog"
            aria-label="Spotify music player"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-muted/50 border-b border-border/50">
              <div className="flex items-center gap-2">
                <svg 
                  className="h-5 w-5 text-[#1DB954]" 
                  viewBox="0 0 24 24" 
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                </svg>
                <span className="text-sm font-medium text-foreground">Now Playing</span>
              </div>
            </div>

            {/* Loading skeleton */}
            {!isLoaded && (
              <div className="h-[80px] bg-muted animate-pulse flex items-center justify-center">
                <span className="text-sm text-muted-foreground">Loading player...</span>
              </div>
            )}

            {/* Spotify iframe - lazy loaded */}
            <iframe
              src={embedUrl}
              width="100%"
              height={compact ? 80 : 352}
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              onLoad={() => setIsLoaded(true)}
              className={`${!isLoaded ? 'hidden' : 'block'}`}
              title="Spotify music player"
              aria-label="Spotify embedded player"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SpotifyEmbed;
