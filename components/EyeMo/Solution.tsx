"use client";

import { motion } from "framer-motion";
import { Lightbulb, Eye, Zap, Shield, Target, Users } from "lucide-react";

export default function EyemoSolution() {
  const features = [
    {
      icon: Eye,
      title: "Advanced Eye Tracking",
      description: "Precise eye movement detection and gaze tracking for seamless computer control.",
    },
    {
      icon: Zap,
      title: "Real-time Processing",
      description: "Lightning-fast response times for natural and intuitive user interactions.",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "All eye-tracking data processed locally with no external data transmission.",
    },
    {
      icon: Target,
      title: "Precise Calibration",
      description: "Personalized calibration system for accurate pointer control and selection.",
    },
    {
      icon: Users,
      title: "Universal Access",
      description: "Designed for users of all abilities, enhancing digital accessibility.",
    },
  ];

  return (
    <section id="solution" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-4"
          >
            <Lightbulb className="w-5 h-5 text-green-400" />
            <span className="text-green-400 font-medium">Our Solution</span>
          </motion.div>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            EyeMo: Revolutionary Eye-Tracking Interface
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            A cutting-edge eye-tracking system that transforms how users interact with digital interfaces, 
            making technology accessible to everyone through natural eye movements.
          </motion.p>
        </div>

        {/* Main Solution Visual */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-12 mb-16 text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <Eye className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">
            Your Eyes, Your Interface
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            EyeMo uses advanced computer vision and machine learning to track eye movements with precision, 
            converting natural gaze patterns into intuitive computer commands.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* How It Works */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 backdrop-blur-sm border border-blue-500/20 rounded-3xl p-12"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">How EyeMo Works</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Calibration</h4>
              <p className="text-gray-400">Quick personalized setup to map your unique eye movements</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Tracking</h4>
              <p className="text-gray-400">Real-time eye movement detection and gaze point calculation</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Interaction</h4>
              <p className="text-gray-400">Natural eye-based cursor control and selection commands</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
