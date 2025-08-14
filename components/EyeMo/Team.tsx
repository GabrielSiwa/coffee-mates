"use client";

import { motion } from "framer-motion";
import { Users, Eye, Brain, Code, Palette } from "lucide-react";

export default function EyemoTeam() {
  const teamMembers = [
    {
      name: "Alessandra Nicole Claur",
      role: "Project Coordinator",
      icon: Users,
      description:
        "Leads project coordination, manages timelines, and ensures seamless collaboration across all development phases.",
      gradient: "from-purple-500 to-blue-500",
    },
    {
      name: "Mitzi Vera Escartin",
      role: "AI Integration Specialist",
      icon: Brain,
      description:
        "Specializes in Azure Cognitive Services integration and AI-powered accessibility features implementation.",
      gradient: "from-pink-500 to-purple-500",
    },
    {
      name: "Lulubelle Fontelo",
      role: "UX/Accessibility Designer",
      icon: Palette,
      description:
        "Designs inclusive user experiences and ensures accessibility compliance for visually impaired users.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      name: "Gabriel Ira Siwa",
      role: "Mobile Developer",
      icon: Code,
      description:
        "Develops React Native application with focus on gesture controls and voice interface implementation.",
      gradient: "from-green-500 to-teal-500",
    },
    {
      name: "Bryan Benedict Teruel",
      role: "Azure Services Engineer",
      icon: Eye,
      description:
        "Implements Azure Computer Vision, Speech Services, and ensures optimal cloud service integration.",
      gradient: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section
      id="team"
      className="py-20 bg-gradient-to-b from-gray-900 to-black"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-2 mb-4"
          >
            <Users className="w-5 h-5 text-purple-400" />
            <span className="text-purple-400 font-medium">Our Team</span>
          </motion.div>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Meet the EyeMo Team
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            A passionate group of researchers, engineers, and designers
            dedicated to making technology more accessible through innovative
            eye-tracking solutions.
          </motion.p>
        </div>

        {/* Team Members Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {teamMembers.slice(0, 3).map((member, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 group"
            >
              <div className="text-center">
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${member.gradient} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <member.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {member.name}
                </h3>
                <div
                  className={`inline-block px-3 py-1 bg-gradient-to-r ${member.gradient} text-white text-sm font-medium rounded-full mb-4`}
                >
                  {member.role}
                </div>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Second Row */}
        <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto">
          {teamMembers.slice(3).map((member, index) => (
            <motion.div
              key={index + 3}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 group"
            >
              <div className="text-center">
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${member.gradient} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <member.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {member.name}
                </h3>
                <div
                  className={`inline-block px-3 py-1 bg-gradient-to-r ${member.gradient} text-white text-sm font-medium rounded-full mb-4`}
                >
                  {member.role}
                </div>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team Mission */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-12 text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <Eye className="w-10 h-10 text-white" />
          </div>

          <h3 className="text-3xl font-bold text-white mb-6">Our Mission</h3>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
            We are Group 5 from INTP 302 - Emerging Trends in Software
            Development, working together to create innovative accessibility
            solutions. EyeMo represents our commitment to using AI and voice
            technology to empower individuals with visual impairments through
            hands-free mobile interaction.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                Voice-First
              </div>
              <p className="text-gray-400">
                Hands-free interaction through voice and gestures
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                AI-Powered
              </div>
              <p className="text-gray-400">
                Azure Cognitive Services for intelligent processing
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                Accessible
              </div>
              <p className="text-gray-400">
                Designed specifically for visual accessibility needs
              </p>
            </div>
          </div>
        </motion.div>

        {/* Research & Development */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Research & Development Focus
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-400" />
                Azure Integration
              </h4>
              <ul className="space-y-2 text-gray-400">
                <li>• Computer Vision API for OCR and scene analysis</li>
                <li>• Speech Services for voice commands and TTS</li>
                <li>• Location Services for GPS conversion</li>
                <li>• Real-time processing and response</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Code className="w-5 h-5 text-blue-400" />
                Mobile Development
              </h4>
              <ul className="space-y-2 text-gray-400">
                <li>• React Native (Expo) cross-platform development</li>
                <li>• Gesture recognition and shake-to-activate</li>
                <li>• Voice-only interface design</li>
                <li>• Accessibility compliance and testing</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
