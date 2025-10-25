import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const BackgroundMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1.0); // 100% volume
  const audioRef = useRef<HTMLAudioElement>(null);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Set initial volume
    audio.volume = volume;

    // Handle audio events
    const handleEnded = () => {
      // Loop the music
      audio.currentTime = 0;
      if (isPlaying) {
        audio.play();
      }
    };

    const handleError = (e: Event) => {
      console.warn("Background music failed to load:", e);
    };

    const handlePlay = () => {
      setIsPlaying(true);
      isPlayingRef.current = true;
    };

    const handlePause = () => {
      setIsPlaying(false);
      isPlayingRef.current = false;
    };

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    // Enable audio on any user interaction anywhere on the page
    const enableAudio = async () => {
      if (!isPlayingRef.current) {
        try {
          await audio.play();
        } catch (error) {
          console.log("Audio play failed, user interaction needed");
        }
      }
    };

    // Listen for any user interaction on the entire page (only once for initial enable)
    const events = ['click', 'touchstart', 'keydown'];
    events.forEach(event => {
      document.addEventListener(event, enableAudio, { once: true, capture: true });
    });

    // Add persistent tap-to-play functionality
    const handleTapToPlay = async (e: Event) => {
      // Only trigger if music is not playing
      if (!isPlayingRef.current) {
        try {
          await audio.play();
        } catch (error) {
          console.log("Audio play failed on tap:", error);
        }
      }
    };

    // Add persistent event listeners for tap-to-play (without once: true)
    const tapEvents = ['click', 'touchstart'];
    tapEvents.forEach(event => {
      document.addEventListener(event, handleTapToPlay, { capture: true });
    });

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      events.forEach(event => {
        document.removeEventListener(event, enableAudio, { capture: true });
      });
      tapEvents.forEach(event => {
        document.removeEventListener(event, handleTapToPlay, { capture: true });
      });
    };
  }, [isPlaying, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
  }, [volume]);

  // Keep ref in sync with state
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const togglePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
      } else {
        await audio.play();
      }
    } catch (error) {
      console.warn("Audio play failed:", error);
    }
  };

  return (
    <>
      {/* Hidden audio element with autoplay */}
      <audio
        ref={audioRef}
        loop
        autoPlay
        muted={false}
        preload="auto"
        src="/harry_potter_theme.mp3"
      />

      {/* Music toggle button */}
      <motion.div
        className="fixed top-4 right-4 z-50"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                onClick={togglePlayPause}
                className="relative bg-background/80 backdrop-blur-sm border-primary/30 hover:border-primary hover:bg-primary/10 transition-all h-12 w-12"
              >
                {isPlaying ? (
                  <Volume2 className="w-5 h-5 text-primary" />
                ) : (
                  <VolumeX className="w-5 h-5 text-muted-foreground" />
                )}
                {isPlaying && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{isPlaying ? "Turn Music Off" : "Turn Music On"}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </motion.div>
    </>
  );
};

export default BackgroundMusic;
