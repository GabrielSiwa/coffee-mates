"use client";

import { motion } from "framer-motion";
import {
  Code,
  Eye,
  Brain,
  Zap,
  Monitor,
  Target,
  Smartphone,
  Volume2,
} from "lucide-react";

export default function EyemoTechStack() {
  const technologies = [
    {
      category: "Azure Cognitive Services",
      icon: Brain,
      color: "from-blue-500 to-cyan-500",
      technologies: [
        {
          name: "Azure Computer Vision",
          description: "OCR for text extraction and scene analysis",
        },
        {
          name: "Azure Speech Services",
          description: "Speech-to-Text and Text-to-Speech capabilities",
        },
        {
          name: "Azure Location Services",
          description: "GPS coordinate to location name conversion",
        },
      ],
    },
    {
      category: "Mobile Development",
      icon: Smartphone,
      color: "from-purple-500 to-pink-500",
      technologies: [
        {
          name: "React Native (Expo)",
          description: "Cross-platform mobile app development framework",
        },
        {
          name: "expo-av",
          description: "Audio and video playback for speech output",
        },
        {
          name: "Mobile Sensors",
          description: "Camera, microphone, and GPS integration",
        },
      ],
    },
    {
      category: "AI Integration",
      icon: Zap,
      color: "from-yellow-500 to-orange-500",
      technologies: [
        {
          name: "REST API Integration",
          description: "Secure communication with Azure services",
        },
        {
          name: "Real-time Processing",
          description: "Immediate OCR and object recognition",
        },
        {
          name: "SSML Formatting",
          description: "High-quality, configurable speech output",
        },
      ],
    },
    {
      category: "Accessibility Features",
      icon: Eye,
      color: "from-green-500 to-teal-500",
      technologies: [
        {
          name: "Gesture Control",
          description: "Shake-to-activate functionality",
        },
        {
          name: "Voice Commands",
          description: "Hands-free voice-only interface",
        },
        {
          name: "Haptic Feedback",
          description: "Tactile confirmations and prompts",
        },
      ],
    },
  ];

  const specs = [
    { label: "Response Time", value: "Real-time", icon: Zap },
    { label: "Platform Support", value: "iOS & Android", icon: Monitor },
    { label: "Voice Languages", value: "Multiple", icon: Brain },
    { label: "Internet Required", value: "Yes", icon: Target },
  ];

  return (
    <section
      id="tech-stack"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-black"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-4"
          >
            <Code className="w-5 h-5 text-blue-400" />
            <span className="text-blue-400 font-medium">Technology Stack</span>
          </motion.div>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Cutting-Edge Technology
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            EyeMo leverages Microsoft Azure Cognitive Services, React Native,
            and mobile device capabilities to deliver a fully accessible,
            voice-controlled mobile experience.
          </motion.p>
        </div>

        {/* Technology Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {technologies.map((category, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center`}
                >
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {category.category}
                </h3>
              </div>

              <div className="space-y-4">
                {category.technologies.map((tech, techIndex) => (
                  <div
                    key={techIndex}
                    className="border-l-2 border-gray-600 pl-4"
                  >
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {tech.name}
                    </h4>
                    <p className="text-gray-400 text-sm">{tech.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Architecture Overview */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            System Architecture
          </h3>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">
                Mobile Input
              </h4>
              <p className="text-gray-400 text-sm">
                Camera, microphone, and gesture sensors for data capture
              </p>
            </div>

            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">
                Azure Processing
              </h4>
              <p className="text-gray-400 text-sm">
                Cloud-based AI services for vision and speech processing
              </p>
            </div>

            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Volume2 className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">
                Audio Output
              </h4>
              <p className="text-gray-400 text-sm">
                High-quality speech synthesis and haptic feedback
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
