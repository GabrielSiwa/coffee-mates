"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Shield,
  Zap,
  Clock,
  Monitor,
  Database,
  ArrowRight,
  Play,
  X,
  ZoomIn,
} from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";
import { useState } from "react";

export default function HeroSection() {
  const [isImageZoomed, setIsImageZoomed] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleImageClick = () => {
    setIsImageZoomed(true);
  };

  const handleCloseModal = () => {
    setIsImageZoomed(false);
  };

  return (
    <>
      <section
        className="relative min-h-screen flex items-center section-padding overflow-hidden bg-[#03203d]"
        id="hero"
      >
        {/* Simple background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-72 h-72 border border-gray-400/30 dark:border-gray-600/20 rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 border border-gray-300/20 dark:border-gray-700/20 rounded-full"></div>
        </div>

        <div className="container-max relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <AnimateOnScroll animation="slideUp" delay={0.1}>
                <h1 className="text-4xl text-center md:text-6xl font-bold leading-tight ">
                  PHARMACY ORDER
                  <br />
                  <span className="text-orange">TRACKING SYSTEM</span>
                </h1>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slideUp" delay={0.2}>
                <div className="text-center lg:text-left">
                  <p className="text-xl text-gray-200">
                    <span className="text-orange">Pharmacy </span>
                    <span className="text-orange">Order </span>
                    in Real Time.
                  </p>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slideUp" delay={0.3}>
                <p className="text-lg text-gray-700 dark:text-gray-300 max-w-xl">
                  Transform your compounding operations with our cutting-edge
                  tracking system that eliminates delays and increases
                  transparency.
                </p>
              </AnimateOnScroll>

              {/* Feature Pills */}
              <AnimateOnScroll animation="slideUp" delay={0.4}>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 bg-gray-100/80 dark:bg-gray-800/50 px-4 py-2 rounded-full">
                    <Shield size={16} className="text-green" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Secure
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-100/80 dark:bg-gray-800/50 px-4 py-2 rounded-full">
                    <Zap size={16} className="text-orange" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Fast
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-100/80 dark:bg-gray-800/50 px-4 py-2 rounded-full">
                    <Clock size={16} className="text-blue" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Scalable
                    </span>
                  </div>
                </div>
              </AnimateOnScroll>

              {/* CTAs */}
              <AnimateOnScroll animation="slideUp" delay={0.5}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => scrollToSection("demo")}
                    className="bg-orange hover:bg-orange/90 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 justify-center transition-colors"
                  >
                    View Live System Demo
                    <ArrowRight size={20} />
                  </button>
                  <button
                    onClick={() => scrollToSection("tech-stack")}
                    className="bg-transparent border-2 border-navy text-navy hover:bg-navy hover:text-white dark:border-gray-300 dark:text-gray-300 dark:hover:bg-gray-300 dark:hover:text-gray-900 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 justify-center transition-colors"
                  >
                    <Play size={20} />
                    See How It Works
                  </button>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Right Content - POTS Image */}
            <AnimateOnScroll animation="fadeIn" delay={0.6}>
              <div className="flex justify-center">
                <div className="relative max-w-lg w-full">
                  {/* POTS Image Container */}
                  <div
                    className="relative cursor-pointer group"
                    onClick={handleImageClick}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleImageClick();
                      }
                    }}
                  >
                    <Image
                      src="/images/tracking.png"
                      alt="POTS - Pharmacy Order Tracking System"
                      width={500}
                      height={400}
                      className="w-full h-auto rounded-2xl shadow-2xl transition-transform duration-300 group-hover:scale-105"
                      priority
                    />

                    {/* Zoom overlay hint */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-2xl transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm rounded-full p-3">
                        <ZoomIn size={24} className="text-gray-800" />
                      </div>
                    </div>

                    {/* Floating Accent Elements */}
                    <motion.div
                      className="absolute -top-4 -right-4 bg-orange text-white p-3 rounded-full shadow-lg"
                      animate={{ rotate: [0, 360] }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <Zap size={20} />
                    </motion.div>

                    <motion.div
                      className="absolute -bottom-4 -left-4 bg-green text-white p-2 rounded-full shadow-lg"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Shield size={18} />
                    </motion.div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Zoomed Image Modal */}
      <AnimatePresence>
        {isImageZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={handleCloseModal}
          >
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
              onClick={handleCloseModal}
              aria-label="Close image"
            >
              <X size={32} />
            </button>

            {/* Zoomed Image */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-[90vw] max-h-[90vh] w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src="/images/tracking.png"
                alt="POTS - Pharmacy Order Tracking System (Zoomed)"
                width={1200}
                height={800}
                className="w-full h-full object-contain rounded-lg"
                priority
              />
            </motion.div>

            {/* Instructions */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/80 text-sm">
              Click anywhere to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
