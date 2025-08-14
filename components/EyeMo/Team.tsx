"use client";

import { motion } from "framer-motion";
import { Users, Eye, Brain, Code, Palette } from "lucide-react";

export default function EyemoTeam() {
  const teamMembers = [
    {
      name: "Alex Chen",
      role: "Lead AI Engineer",
      icon: Brain,
      description: "Specializes in computer vision and machine learning algorithms for eye-tracking systems.",
      gradient: "from-purple-500 to-blue-500",
    },
    {
      name: "Sarah Kim",
      role: "UX/UI Designer",
      icon: Palette,
      description: "Creates intuitive interfaces and accessibility-focused design solutions.",
      gradient: "from-pink-500 to-purple-500",
    },
    {
      name: "Michael Rodriguez",
      role: "Computer Vision Specialist",
      icon: Eye,
      description: "Expert in real-time image processing and gaze estimation algorithms.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      name: "Emma Thompson",
      role: "Full-Stack Developer",
      icon: Code,
      description: "Develops robust backend systems and responsive frontend applications.",
      gradient: "from-green-500 to-teal-500",
    },
  ];

  return (
    <section id="team" className="py-20 bg-gradient-to-b from-gray-900 to-black">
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
            A passionate group of researchers, engineers, and designers dedicated to making 
            technology more accessible through innovative eye-tracking solutions.
          </motion.p>
        </div>

        {/* Team Members Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 group"
            >
              <div className="flex items-start gap-6">
                <div className={`w-16 h-16 bg-gradient-to-r ${member.gradient} rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <member.icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                  <div className={`inline-block px-3 py-1 bg-gradient-to-r ${member.gradient} text-white text-sm font-medium rounded-full mb-4`}>
                    {member.role}
                  </div>
                  <p className="text-gray-400 leading-relaxed">{member.description}</p>
                </div>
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
            We believe that technology should be accessible to everyone, regardless of physical abilities. 
            EyeMo represents our commitment to breaking down barriers and creating innovative solutions 
            that empower users through natural, intuitive eye-based interactions.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                Innovation
              </div>
              <p className="text-gray-400">Pushing the boundaries of eye-tracking technology</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                Accessibility
              </div>
              <p className="text-gray-400">Making technology inclusive for all users</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                Impact
              </div>
              <p className="text-gray-400">Creating meaningful change in people's lives</p>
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
          <h3 className="text-2xl font-bold text-white text-center mb-8">Research & Development Focus</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-400" />
                Advanced Algorithms
              </h4>
              <ul className="space-y-2 text-gray-400">
                <li>• Deep learning models for gaze estimation</li>
                <li>• Real-time eye movement prediction</li>
                <li>• Adaptive calibration techniques</li>
                <li>• Multi-modal interaction systems</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Code className="w-5 h-5 text-blue-400" />
                Technology Integration
              </h4>
              <ul className="space-y-2 text-gray-400">
                <li>• Cross-platform compatibility</li>
                <li>• Hardware optimization</li>
                <li>• Privacy-preserving processing</li>
                <li>• Accessibility standards compliance</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
