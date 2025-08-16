"use client";

import { motion } from "framer-motion";
import { Play, Eye, MousePointer, Settings, Zap } from "lucide-react";
import { useState } from "react";

export default function EyemoDemo() {
  const [activeDemo, setActiveDemo] = useState(0);

  const demoFeatures = [
    {
      icon: Eye,
      title: "Gaze Tracking",
      description: "Real-time eye movement detection and cursor control",
      demoVideo: "/demo/eyemo-gaze-tracking.mp4",
    },
    {
      icon: MousePointer,
      title: "Click & Select",
      description: "Eye-based clicking and selection mechanisms",
      demoVideo: "/demo/eyemo-click-select.mp4",
    },
    {
      icon: Settings,
      title: "Calibration",
      description: "Personalized setup for optimal tracking accuracy",
      demoVideo: "/demo/eyemo-calibration.mp4",
    },
    {
      icon: Zap,
      title: "Accessibility Features",
      description: "Enhanced interaction for users with different abilities",
      demoVideo: "/demo/eyemo-accessibility.mp4",
    },
  ];

  return (
    <section
      id="demo"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-eyemo/20 border-b border-gray-700"
    >
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight"
          >
            See EyeMo in Action
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Experience the power of eye-tracking technology with our interactive
            demonstrations showcasing real-world applications and accessibility
            features.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
