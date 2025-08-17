"use client";

import { motion } from "framer-motion";
import {
  Play,
  ArrowDown,
  Eye,
  Zap,
  MapPin,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function EyemoHero() {
  const [showControls, setShowControls] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);

  // Add CSS to hide download button globally
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      video::-webkit-media-controls-download-button {
        display: none !important;
      }
      
      video::-webkit-media-controls-fullscreen-button {
        display: block !important;
      }
      
      video::-webkit-media-controls-play-button {
        display: block !important;
      }
      
      video::-webkit-media-controls-volume-slider {
        display: block !important;
      }
      
      video::-webkit-media-controls-mute-button {
        display: block !important;
      }
      
      video::-webkit-media-controls-timeline {
        display: block !important;
      }
      
      video::-webkit-media-controls-current-time-display {
        display: block !important;
      }
      
      video::-webkit-media-controls-time-remaining-display {
        display: block !important;
      }
      
      video::-webkit-media-controls-toggle-closed-captions-button {
        display: none !important;
      }
      
      video::-webkit-media-controls-overflow-button {
        display: none !important;
      }
      
      video::-webkit-media-controls-cast-button {
        display: none !important;
      }
      
      video::-webkit-media-controls-picture-in-picture-button {
        display: none !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const handleVideoClick = () => {
    setShowControls(true);
    setTimeout(() => setShowControls(false), 3000);
  };

  return (
    <section
      id="hero"
      className="min-h-screen bg-eyemo/20 relative overflow-hidden border-b border-gray-700"
    >
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-eyemo/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-eyemo/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-green-500/5 rounded-full blur-2xl animate-pulse delay-500" />
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #0d8043 1px, transparent 0)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-0 flex flex-col items-center justify-center text-center mt-12">
        {/* Header Text */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-eyemo to-green-400 bg-clip-text text-transparent">
              EyeMo
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 max-w-5xl mx-auto leading-relaxed">
            Empowering{" "}
            <span className="text-eyemo font-semibold">
              visual accessibility
            </span>{" "}
            through voice-controlled AI technology
          </p>
        </motion.div>
      </div>

      {/* Desktop Video with Working Custom Controls - Show on desktop only */}
      <div className="relative w-full max-w-4xl mx-auto px-4 mb-12 hidden md:block">
        <div
          className="relative bg-black rounded-lg overflow-hidden shadow-2xl cursor-pointer group"
          onClick={handleVideoClick}
        >
          <video
            ref={videoRef}
            className="w-full h-auto"
            autoPlay
            muted
            loop
            playsInline
            controlsList="nodownload noremoteplayback noplaybackrate nofullscreen"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          >
            <source src="/demo/eyemo/EyeMo-Ad.mp4" type="video/mp4" />
          </video>

          {/* Custom Controls - Simpler Implementation */}
          {showControls && (
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              {/* Center Play/Pause Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlayPause();
                }}
                className="w-20 h-20 bg-eyemo/80 rounded-full flex items-center justify-center text-white shadow-lg backdrop-blur-sm hover:scale-110 transition-transform"
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8" />
                ) : (
                  <Play className="w-8 h-8 ml-1" />
                )}
              </button>

              {/* Control Bar */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Play/Pause */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePlayPause();
                    }}
                    className="w-10 h-10 bg-gray-800/80 rounded-full flex items-center justify-center text-white backdrop-blur-sm hover:scale-110 transition-transform"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </button>

                  {/* Mute/Unmute */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMute();
                    }}
                    className="w-10 h-10 bg-gray-800/80 rounded-full flex items-center justify-center text-white backdrop-blur-sm hover:scale-110 transition-transform"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Fullscreen */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFullscreen();
                  }}
                  className="w-10 h-10 bg-gray-800/80 rounded-full flex items-center justify-center text-white backdrop-blur-sm hover:scale-110 transition-transform"
                >
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Hint Text */}
          {!showControls && (
            <div className="absolute top-4 left-4 bg-black/50 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm group-hover:opacity-100 opacity-0 transition-opacity">
              Click to show controls
            </div>
          )}
        </div>
      </div>

      {/* Mobile Video - Show on mobile only */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="relative w-full px-4 mb-12 group flex md:hidden items-center justify-center"
      >
        <div className="relative w-full max-w-lg mx-auto">
          {/* Mobile aspect ratio container */}
          <div className="relative w-full h-0 pb-[56.25%] bg-black rounded-lg overflow-hidden shadow-2xl">
            <video
              ref={mobileVideoRef}
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              controls
              controlsList="nodownload noremoteplayback noplaybackrate"
            >
              <source src="/demo/eyemo/EyeMo-Ad.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </motion.div>

      {/* Continue with the rest inside container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 text-center">
        {/* Enhanced Key Features */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto mt-4"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="text-center group"
          >
            <div className="relative w-16 h-16 bg-eyemo/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg group-hover:shadow-eyemo/20 transition-all duration-300">
              <Eye className="w-8 h-8 text-eyemo group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h4 className="text-white font-bold text-lg mb-3 group-hover:text-eyemo transition-colors duration-300">
              Read Text
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Instant OCR and speech output for any text
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="text-center group"
          >
            <div className="relative w-16 h-16 bg-eyemo/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg group-hover:shadow-eyemo/20 transition-all duration-300">
              <Zap className="w-8 h-8 text-eyemo group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h4 className="text-white font-bold text-lg mb-3 group-hover:text-eyemo transition-colors duration-300">
              Scene Analysis
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              AI-powered environment description and object detection
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="text-center group"
          >
            <div className="relative w-16 h-16 bg-eyemo/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg group-hover:shadow-eyemo/20 transition-all duration-300">
              <MapPin className="w-8 h-8 text-eyemo group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h4 className="text-white font-bold text-lg mb-3 group-hover:text-eyemo transition-colors duration-300">
              Location Services
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Voice-announced GPS and location identification
            </p>
          </motion.div>
        </motion.div>

        {/* Enhanced CTA Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 mb-12 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const demoSection = document.getElementById("demo");
              if (demoSection) {
                demoSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="relative px-10 py-4 bg-eyemo text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:shadow-eyemo/20 transition-all duration-300 group overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
            <span className="relative flex items-center justify-center gap-2">
              <Play className="w-5 h-5" />
              Watch Full Demo
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const techStackSection = document.getElementById("tech-stack");
              if (techStackSection) {
                techStackSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="px-10 py-4 border-2 border-eyemo text-eyemo font-bold rounded-2xl hover:bg-eyemo hover:text-white transition-all duration-300 backdrop-blur-sm"
          >
            Learn More
          </motion.button>
        </motion.div>

        {/* Enhanced Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center text-gray-400">
            <span className="text-sm mb-2">Explore EyeMo</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
