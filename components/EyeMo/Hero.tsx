"use client";

import { motion } from "framer-motion";
import { Play, ArrowDown, Eye, Zap, MapPin, Sparkles } from "lucide-react";

export default function EyemoHero() {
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

      {/* Video Ad - Outside container */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="relative w-screen h-[67vh] bg-eyemo/30 mb-12 group flex items-center justify-center"
      >
        <video
          className="h-full w-auto object-contain rounded-lg"
          autoPlay
          muted
          loop
          playsInline
          controls
          controlsList="nodownload noremoteplayback noplaybackrate"
        >
          <source src="/demo/eyemo/EyeMo-Ad.mp4" type="video/mp4" />
        </video>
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
          className="flex flex-col sm:flex-row gap-6 mb-12  justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative px-10 py-4 bg-eyemo text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:shadow-eyemo/20 transition-all duration-300 group overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
            <span className="relative flex items-center text-center gap-2">
              <Play className="w-5 h-5" />
              Watch Full Demo
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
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
