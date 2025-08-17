"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Smartphone,
  Tablet,
  Play,
  Eye,
  MousePointer,
} from "lucide-react";
import AnimateOnScroll from "../AnimateOnScroll";

const demoImages = [
  {
    id: 1,
    src: "/demo/login-demo.mp4",
    alt: "Pharmacy Login Interface",
    title: "Secure Login System",
    description: "Multi-role authentication for pharmacies and employees",
    device: "desktop",
  },
  {
    id: 2,
    src: "/demo/orders-demo.mp4",
    alt: "Placing Order",
    title: "Real-time Order Placement",
    description: "Seamless order management for pharmacies",
    device: "desktop",
  },
  {
    id: 3,
    src: "/demo/tracking-demo.mp4",
    alt: "Order Tracking Interface",
    title: "Multi-Stage Tracking",
    description: "Track orders through every stage of processing",
    device: "desktop",
  },
  {
    id: 4,
    src: "/demo/content-safety-demo.mp4",
    alt: "Content Safety Interface",
    title: "Content Safety",
    description: "Ensuring safe and compliant content delivery",
    device: "desktop",
  },
  {
    id: 5,
    src: "/demo/update-order-demo.mp4",
    alt: "Order Update Interface",
    title: "Order Update",
    description: "Update orders with real-time information",
    device: "desktop",
  },
];

// Video component with intersection observer
const VideoPlayer = ({
  src,
  onError,
  imageId,
}: {
  src: string;
  onError: (id: number) => void;
  imageId: number;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            video.play();
          } else {
            setIsInView(false);
            video.pause();
          }
        });
      },
      {
        threshold: 0.5, // Play when 50% of video is visible
      }
    );

    observer.observe(video);

    return () => {
      observer.unobserve(video);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      muted
      loop
      playsInline
      onError={() => onError(imageId)}
    />
  );
};

// Fallback placeholder component
const DemoPlaceholder = ({
  title,
  description,
  device,
}: {
  title: string;
  description: string;
  device: string;
}) => (
  <div className="relative h-64 bg-gradient-to-br from-navy/10 to-orange/10 rounded-lg border-2 border-dashed border-navy/30 flex flex-col items-center justify-center p-6 group-hover:border-orange/50 transition-colors">
    <div className="text-navy/40 mb-4">
      {device === "mobile" ? (
        <Smartphone size={48} />
      ) : device === "tablet" ? (
        <Tablet size={48} />
      ) : (
        <Monitor size={48} />
      )}
    </div>
    <h4 className="font-semibold text-navy mb-2">{title}</h4>
    <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
      {description}
    </p>
    <div className="absolute top-2 right-2 bg-orange text-white text-xs px-2 py-1 rounded">
      Demo Coming Soon
    </div>
  </div>
);

export default function DemoSection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const handleImageError = (imageId: number) => {
    setImageErrors((prev) => new Set([...prev, imageId]));
  };

  const openLightbox = (imageId: number) => {
    if (!imageErrors.has(imageId)) {
      setSelectedImage(imageId);
    }
  };

  const closeLightbox = () => setSelectedImage(null);

  const navigateImage = (direction: "prev" | "next") => {
    if (selectedImage === null) return;

    const currentIndex = demoImages.findIndex(
      (img) => img.id === selectedImage
    );
    let newIndex;

    if (direction === "prev") {
      newIndex = currentIndex > 0 ? currentIndex - 1 : demoImages.length - 1;
    } else {
      newIndex = currentIndex < demoImages.length - 1 ? currentIndex + 1 : 0;
    }

    setSelectedImage(demoImages[newIndex].id);
  };

  const selectedImageData = demoImages.find((img) => img.id === selectedImage);

  return (
    <>
      <section className="section-padding bg-[#03203d]" id="demo">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-8">
            <AnimateOnScroll animation="fadeIn">
              <h2 className="section-subheader font-bold text-white">
                See <span className="text-orange">POTS</span> in Action
              </h2>
            </AnimateOnScroll>
          </div>
          {/* Demo Grid - First 4 items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {demoImages.slice(0, 4).map((image, index) => (
              <AnimateOnScroll
                key={image.id}
                animation="slideUp"
                delay={index * 0.1}
              >
                <motion.div
                  className="group relative bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-700 hover:shadow-xl transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  {/* Image Container */}
                  <div className="relative h-56 overflow-hidden">
                    {imageErrors.has(image.id) ? (
                      <DemoPlaceholder
                        title={image.title}
                        description={image.description}
                        device={image.device}
                      />
                    ) : (
                      <>
                        <VideoPlayer
                          src={image.src}
                          onError={handleImageError}
                          imageId={image.id}
                        />

                        {/* Device Indicator */}
                        <div className="absolute top-4 right-4 text-white">
                          {image.device === "mobile" ? (
                            <Smartphone size={20} />
                          ) : image.device === "tablet" ? (
                            <Tablet size={20} />
                          ) : (
                            <Monitor size={20} />
                          )}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-3">
                    <h3 className="text-lg font-bold text-white mb-1">
                      {image.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {image.description}
                    </p>

                    {!imageErrors.has(image.id) && (
                      <button
                        onClick={() => openLightbox(image.id)}
                        className="inline-flex items-center gap-2 text-orange hover:text-orange/80 font-medium transition-colors"
                      >
                        <Play size={16} />
                        Launch Demo
                      </button>
                    )}
                  </div>
                </motion.div>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Centered 5th Demo Item */}
          <div className="flex justify-center mb-12">
            <AnimateOnScroll animation="slideUp" delay={0.4}>
              <motion.div
                className="group relative bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-700 hover:shadow-xl transition-all duration-300 w-full max-w-md"
                whileHover={{ y: -5 }}
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  {imageErrors.has(5) ? (
                    <DemoPlaceholder
                      title={demoImages[4].title}
                      description={demoImages[4].description}
                      device={demoImages[4].device}
                    />
                  ) : (
                    <>
                      <VideoPlayer
                        src={demoImages[4].src}
                        onError={handleImageError}
                        imageId={5}
                      />

                      {/* Device Indicator */}
                      <div className="absolute top-4 right-4 text-white">
                        <Monitor size={20} />
                      </div>
                    </>
                  )}
                </div>

                {/* Content */}
                <div className="p-3">
                  <h3 className="text-lg font-bold text-white mb-1">
                    {demoImages[4].title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {demoImages[4].description}
                  </p>

                  {!imageErrors.has(5) && (
                    <button
                      onClick={() => openLightbox(5)}
                      className="inline-flex items-center gap-2 text-orange hover:text-orange/80 font-medium transition-colors"
                    >
                      <Play size={16} />
                      Launch Demo
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimateOnScroll>
          </div>

          {/* Full Demo Section */}
          <AnimateOnScroll animation="fadeIn" delay={0.4}>
            <div className="text-center">
              <div className="bg-gradient-to-r from-navy to-orange p-8 rounded-xl text-white">
                <h3 className="text-2xl font-bold mb-4">
                  Want to See the Complete System?
                </h3>
                <p className="text-white/80 mb-6 max-w-2xl mx-auto">
                  Access our comprehensive demo showcasing the full POTS
                  experience, including detailed workflows, advanced features,
                  and complete user journeys.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://drive.google.com/file/d/1pCVGkfGAhbcDpvzAsYjBE6xmcYPhl00_/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-navy px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    <Play size={20} />
                    View Full Demo
                  </a>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && selectedImageData && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="relative max-w-5xl max-h-[90vh] bg-gray-800 rounded-xl overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {selectedImageData.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {selectedImageData.description}
                  </p>
                </div>
                <button
                  onClick={closeLightbox}
                  className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Video */}
              <div className="relative">
                <video
                  src={selectedImageData.src}
                  className="w-full h-auto max-h-[60vh] object-contain"
                  controls
                  autoPlay
                  loop={false}
                  playsInline
                  controlsList="nodownload noremoteplayback noplaybackrate"
                  onEnded={() => {
                    setTimeout(() => navigateImage("next"), 1000); // 1 second delay
                  }}
                />

                {/* Navigation */}
                <button
                  onClick={() => navigateImage("prev")}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={() => navigateImage("next")}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
              </div>

              {/* Footer */}
              <div className="p-6 bg-gray-900 flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {demoImages.findIndex((img) => img.id === selectedImage) + 1}{" "}
                  of {demoImages.length}
                </span>
                <div className="flex gap-2">
                  {demoImages.map((img, index) => (
                    <button
                      key={img.id}
                      onClick={() => setSelectedImage(img.id)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        img.id === selectedImage ? "bg-orange" : "bg-gray-600"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
