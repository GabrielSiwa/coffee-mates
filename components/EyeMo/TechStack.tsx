"use client";

import { motion } from "framer-motion";
import { Code, Cpu, Eye, Brain, Zap, Monitor, Target } from "lucide-react";

export default function EyemoTechStack() {
  const technologies = [
    {
      category: "Computer Vision",
      icon: Eye,
      color: "from-blue-500 to-cyan-500",
      technologies: [
        { name: "OpenCV", description: "Advanced computer vision library for image processing" },
        { name: "MediaPipe", description: "Google's framework for multimodal perception" },
        { name: "TensorFlow", description: "Machine learning platform for eye tracking models" },
      ],
    },
    {
      category: "Machine Learning",
      icon: Brain,
      color: "from-purple-500 to-pink-500",
      technologies: [
        { name: "PyTorch", description: "Deep learning framework for neural networks" },
        { name: "Scikit-learn", description: "Machine learning algorithms and utilities" },
        { name: "NumPy", description: "Numerical computing and array processing" },
      ],
    },
    {
      category: "Real-time Processing",
      icon: Zap,
      color: "from-yellow-500 to-orange-500",
      technologies: [
        { name: "WebRTC", description: "Real-time communication for camera access" },
        { name: "WebGL", description: "Hardware-accelerated graphics rendering" },
        { name: "Web Workers", description: "Background processing for performance" },
      ],
    },
    {
      category: "User Interface",
      icon: Monitor,
      color: "from-green-500 to-teal-500",
      technologies: [
        { name: "React", description: "Modern frontend framework for UI development" },
        { name: "TypeScript", description: "Type-safe JavaScript for reliable code" },
        { name: "Tailwind CSS", description: "Utility-first CSS framework for styling" },
      ],
    },
  ];

  const specs = [
    { label: "Tracking Accuracy", value: "±0.5°", icon: Target },
    { label: "Latency", value: "<16ms", icon: Zap },
    { label: "Frame Rate", value: "60 FPS", icon: Monitor },
    { label: "Calibration Time", value: "~30s", icon: Eye },
  ];

  return (
    <section id="tech-stack" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6">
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
            EyeMo leverages state-of-the-art technologies in computer vision, machine learning, 
            and real-time processing to deliver precise eye-tracking capabilities.
          </motion.p>
        </div>

        {/* Technology Categories */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {technologies.map((category, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{category.category}</h3>
              </div>

              <div className="space-y-4">
                {category.technologies.map((tech, techIndex) => (
                  <div key={techIndex} className="border-l-2 border-gray-600 pl-4">
                    <h4 className="text-lg font-semibold text-white mb-1">{tech.name}</h4>
                    <p className="text-gray-400 text-sm">{tech.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Performance Specifications */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-12"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">Performance Specifications</h3>
          
          <div className="grid md:grid-cols-4 gap-8">
            {specs.map((spec, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Cpu className="w-8 h-8 text-white" />
                </div>
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                  {spec.value}
                </div>
                <div className="text-gray-300 font-medium">{spec.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Architecture Overview */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">System Architecture</h3>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Camera Input</h4>
              <p className="text-gray-400 text-sm">High-resolution webcam or specialized eye-tracking camera</p>
            </div>
            
            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">AI Processing</h4>
              <p className="text-gray-400 text-sm">Machine learning models for gaze estimation and tracking</p>
            </div>
            
            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Monitor className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Interface Control</h4>
              <p className="text-gray-400 text-sm">Real-time cursor control and interaction commands</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
