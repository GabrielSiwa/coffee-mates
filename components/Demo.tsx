"use client";

import { useState } from "react";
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
import AnimateOnScroll from "./AnimateOnScroll";

const demoImages = [
  {
    id: 1,
    src: "/demo/login-demo.mp4",
    alt: "Pharmacy Login Interface",
    title: "Secure Login System",
    description: "Multi-role authentication for pharmacies and employees",
    category: "Authentication",
    device: "desktop",
  },
  {
    id: 2,
    src: "/demo/dashboard.mp4",
    alt: "Order Management Dashboard",
    title: "Real-time Dashboard",
    description: "Comprehensive order tracking and management interface",
    category: "Dashboard",
    device: "desktop",
  },
  {
    id: 3,
    src: "/demo/trackorder-demo.mp4",
    alt: "Order Tracking Interface",
    title: "Multi-Stage Tracking",
    description: "Track orders through every stage of processing",
    category: "Tracking",
    device: "desktop",
  },
  {
    id: 4,
    src: "/demo/mobile-view.mp4",
    alt: "Mobile Responsive View",
    title: "Mobile Experience",
    description: "Optimized interface for mobile devices",
    category: "Mobile",
    device: "mobile",
  },
];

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
          <div className="text-center mb-16">
            <AnimateOnScroll animation="fadeIn">
              <div className="section-header bg-orange-700">
                <Eye size={32} />
                Interactive Demo
              </div>
              <h2 className="section-subheader font-bold text-white">
                See <span className="text-orange">POTS</span> in Action
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Explore our pharmacy order tracking system through these
                interactive previews and see how we're revolutionizing
                medication order management.
              </p>
            </AnimateOnScroll>
          </div>

          {/* Demo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {demoImages.map((image, index) => (
              <AnimateOnScroll
                key={image.id}
                animation="slideUp"
                delay={index * 0.1}
              >
                <motion.div
                  className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden">
                    {imageErrors.has(image.id) ? (
                      <DemoPlaceholder
                        title={image.title}
                        description={image.description}
                        device={image.device}
                      />
                    ) : (
                      <>
                        <video
                          src={image.src}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          muted
                          loop
                          playsInline
                          onError={() => handleImageError(image.id)}
                          onMouseEnter={(e) => e.currentTarget.play()}
                          onMouseLeave={(e) => e.currentTarget.pause()}
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-4 left-4 right-4">
                            <button
                              onClick={() => openLightbox(image.id)}
                              className="flex items-center gap-2 px-4 py-2 bg-orange text-white rounded-lg font-medium hover:bg-orange/90 transition-colors"
                            >
                              <MousePointer size={16} />
                              View Demo
                            </button>
                          </div>
                        </div>

                        {/* Category Badge */}
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-blue text-white text-xs font-medium rounded-full">
                            {image.category}
                          </span>
                        </div>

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
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {image.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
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

          {/* Call to Action */}
          <AnimateOnScroll animation="fadeIn" delay={0.4}>
            <div className="text-center">
              <div className="bg-gradient-to-r from-navy to-orange p-8 rounded-xl text-white">
                <h3 className="text-2xl font-bold mb-4">
                  Ready to Experience POTS?
                </h3>
                <p className="text-white/80 mb-6 max-w-2xl mx-auto">
                  Contact us to schedule a live demonstration and see how our
                  pharmacy order tracking system can transform your operations.
                </p>
                <button className="bg-white text-navy px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Schedule Live Demo
                </button>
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
              className="relative max-w-5xl max-h-[90vh] bg-white dark:bg-gray-800 rounded-xl overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {selectedImageData.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {selectedImageData.description}
                  </p>
                </div>
                <button
                  onClick={closeLightbox}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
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
                  muted
                  loop
                  playsInline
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
              <div className="p-6 bg-gray-50 dark:bg-gray-900 flex items-center justify-between">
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
                        img.id === selectedImage
                          ? "bg-orange"
                          : "bg-gray-300 dark:bg-gray-600"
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
