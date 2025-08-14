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
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-2 mb-4"
          >
            <Play className="w-5 h-5 text-purple-400" />
            <span className="text-purple-400 font-medium">Live Demo</span>
          </motion.div>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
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

        {/* Demo Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-12">
          {demoFeatures.map((feature, index) => (
            <motion.button
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onClick={() => setActiveDemo(index)}
              className={`p-6 rounded-xl border transition-all duration-300 ${
                activeDemo === index
                  ? "bg-purple-500/20 border-purple-500 text-white"
                  : "bg-gray-800/50 border-gray-700 text-gray-400 hover:border-purple-500/50"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                  activeDemo === index
                    ? "bg-gradient-to-r from-purple-500 to-blue-500"
                    : "bg-gray-700"
                }`}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm opacity-80">{feature.description}</p>
            </motion.button>
          ))}
        </div>

        {/* Demo Video/Content Area */}
        <motion.div
          key={activeDemo}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 mb-12"
        >
          <div className="aspect-video bg-gray-800 rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden">
            {/* Placeholder for demo video */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20"></div>
            <div className="relative z-10 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                {(() => {
                  const IconComponent = demoFeatures[activeDemo].icon;
                  return <IconComponent className="w-10 h-10 text-white" />;
                })()}
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {demoFeatures[activeDemo].title}
              </h3>
              <p className="text-gray-300 mb-6">
                {demoFeatures[activeDemo].description}
              </p>
              <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-2 mx-auto">
                <Play className="w-5 h-5" />
                Play Demo
              </button>
            </div>
          </div>
        </motion.div>

        {/* Interactive Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              Precision Tracking
            </h3>
            <p className="text-gray-400">
              Sub-degree accuracy for precise cursor control and natural
              interaction.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              Real-time Response
            </h3>
            <p className="text-gray-400">
              Ultra-low latency processing for seamless and responsive
              interactions.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Settings className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Easy Setup</h3>
            <p className="text-gray-400">
              Quick calibration process that adapts to individual eye
              characteristics.
            </p>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-6">
            Ready to Try EyeMo?
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200">
              Download Beta
            </button>
            <button className="px-8 py-4 border border-purple-400 text-purple-300 font-semibold rounded-xl hover:bg-purple-500/10 transition-all duration-200">
              Request Demo
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
