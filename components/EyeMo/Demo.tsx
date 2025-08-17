"use client";

import { motion } from "framer-motion";
import { Play, Eye, Download } from "lucide-react";

export default function EyemoDemo() {
  return (
    <section
      id="demo"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-eyemo/20 border-b border-gray-700"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Header Section */}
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

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Demo Video (9:16 Aspect Ratio) */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-sm mx-auto">
              {/* 9:16 Aspect Ratio Container */}
              <div className="relative w-full h-0 pb-[177.78%] bg-black rounded-2xl overflow-hidden shadow-2xl">
                <video
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  controlsList="nodownload noremoteplayback noplaybackrate"
                >
                  <source
                    src="/demo/eyemo/DemoVideo_EyeMo.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Simple Text Content */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <motion.h3
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-3xl md:text-4xl font-bold text-white mb-6"
              >
                Complete EyeMo Experience
              </motion.h3>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-lg text-gray-300 mb-8 leading-relaxed"
              >
                Watch our comprehensive demonstration showcasing how EyeMo
                transforms digital accessibility through advanced eye-tracking
                and voice-controlled navigation. See real-time interaction in
                action.
              </motion.p>
            </div>

            {/* Key Benefits */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="bg-gray-800/30 rounded-xl p-6 backdrop-blur-sm border border-gray-700/50"
            >
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-6 h-6 text-eyemo" />
                <h4 className="text-white font-semibold text-lg">
                  What You'll See
                </h4>
              </div>
              <ul className="space-y-2 text-gray-300">
                <li>• Voice commands for seamless navigation</li>
                <li>• Accessibility features in action</li>
                <li>• Complete user interaction workflow</li>
              </ul>
            </motion.div>

            {/* Call to Action Buttons */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-8 py-4 bg-eyemo text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:shadow-eyemo/20 transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
                <span className="relative flex flex-col items-center justify-center gap-1">
                  <div className="flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    <span>Visit our Emergex booth to try live demo</span>
                  </div>
                  <div className="text-xs opacity-90 font-normal">
                    CapCon • Aug 20 • 10-11:30am • Senator Burns NK013
                  </div>
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
