"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  Eye,
  Smartphone,
  Volume2,
  Navigation,
} from "lucide-react";

export default function EyemoProblem() {
  const problems = [
    {
      icon: Eye,
      title: "Apple VoiceOver Limitations",
      description:
        "Reads on-screen elements but does not describe surroundings or provide environmental context.",
    },
    {
      icon: Smartphone,
      title: "Cluttered UI Interfaces",
      description:
        "Apps like Seeing AI offer scene understanding but have cluttered interfaces requiring touch navigation.",
    },
    {
      icon: Navigation,
      title: "Platform Limitations",
      description:
        "Google Lookout is limited to Android and offers minimal voice command capabilities for cross-platform use.",
    },
  ];

  return (
    <section
      id="problem"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-eyemo-primary-900 to-eyemo-primary-800 border-b border-gray-700"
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
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <span className="text-red-400 font-medium">The Problem</span>
          </motion.div>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight"
          >
            Current Accessibility Tool Limitations
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Visually impaired individuals face significant challenges in
            independently navigating their environment or accessing printed
            materials. Existing tools have critical limitations that prevent
            full accessibility.
          </motion.p>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl flex items-center justify-center mb-6">
                <problem.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">
                {problem.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Core Challenge */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-red-900/50 to-orange-900/50 backdrop-blur-sm border border-red-500/20 rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            The Gap in Accessibility
          </h3>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            There is no lightweight, fully hands-free, cross-platform
            accessibility solution built from the ground up to prioritize voice
            and haptic interaction over visual interfaces.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
