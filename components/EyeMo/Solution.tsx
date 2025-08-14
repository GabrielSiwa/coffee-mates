"use client";

import { motion } from "framer-motion";
import { Lightbulb, Eye, Zap, Shield, Target, Users } from "lucide-react";

export default function EyemoSolution() {
  const features = [
    {
      icon: Eye,
      title: "Read Text",
      description:
        "Captures images using device camera and uses Azure Computer Vision OCR for printed and handwritten text extraction with speech output.",
    },
    {
      icon: Zap,
      title: "Describe Surroundings",
      description:
        "Takes camera snapshots and uses Azure Computer Vision to detect objects, describe scenes, and provide natural-language summaries.",
    },
    {
      icon: Target,
      title: "Announce Location",
      description:
        "Retrieves GPS coordinates and converts them into human-readable location names announced via Azure Text-to-Speech.",
    },
    {
      icon: Users,
      title: "Shake-to-Activate",
      description:
        "Gesture-activated interface that removes the need for on-screen menu navigation or visual interaction.",
    },
    {
      icon: Shield,
      title: "Voice-Only Interface",
      description:
        "End-to-end interaction through voice commands and haptic feedback, designed for hands-free accessibility.",
    },
  ];

  return (
    <section
      id="solution"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-eyemo-primary-800 to-eyemo-primary-900 border-b border-gray-700"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-4"
          >
            <Lightbulb className="w-5 h-5 text-eyemo-secondary" />
            <span className="text-eyemo-secondary font-medium">
              Our Solution
            </span>
          </motion.div>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight"
          >
            EyeMo: AI-Powered Voice-Controlled Mobile App
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            A revolutionary mobile application that empowers individuals with
            visual impairments through Azure Cognitive Services, delivering
            real-time OCR, scene recognition, and geolocation features.
          </motion.p>
        </div>

        {/* Main Solution Visual */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-eyemo-gradient-card backdrop-blur-sm rounded-3xl p-12 mb-16 text-center opacity-30"
        >
          <div className="w-20 h-20 bg-eyemo-gradient-primary rounded-full flex items-center justify-center mx-auto mb-8">
            <Eye className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">
            Your Voice, Your Interface
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            EyeMo uses Azure Cognitive Services and gesture activation to
            provide a fully hands-free experience, converting voice commands and
            shake gestures into powerful accessibility tools.
          </p>
        </motion.div>

        {/* Features Grid - First Row (3 features) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {features.slice(0, 3).map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-eyemo-primary-800 opacity-50 backdrop-blur-sm border border-eyemo-primary/20 rounded-2xl p-8 hover:border-eyemo-primary hover:opacity-30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 bg-eyemo-gradient-primary rounded-xl flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {feature.title}
                </h3>
              </div>

              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Features Grid - Second Row (2 features, centered) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16 max-w-4xl mx-auto">
          {features.slice(3).map((feature, index) => (
            <motion.div
              key={index + 3}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-eyemo-primary-800 opacity-50 backdrop-blur-sm border border-eyemo-primary/20 rounded-2xl p-8 hover:border-eyemo-primary hover:opacity-30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 bg-eyemo-gradient-primary rounded-xl flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* How It Works */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 backdrop-blur-sm rounded-3xl p-12"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            How EyeMo Works
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">
                Shake to Activate
              </h4>
              <p className="text-gray-400">
                Simple gesture activation eliminates need for visual navigation
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">
                Voice Commands
              </h4>
              <p className="text-gray-400">
                Azure Speech Services process voice input and provide audio
                feedback
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">
                AI Processing
              </h4>
              <p className="text-gray-400">
                Azure Computer Vision analyzes images and converts results to
                speech
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
