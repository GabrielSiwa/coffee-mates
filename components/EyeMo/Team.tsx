"use client";

import { motion } from "framer-motion";
import { Users, Brain, Code, Coffee, Eye, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";
import { useState } from "react";

export default function EyemoTeam() {
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());

  const handleImageError = (memberName: string) => {
    setImageErrors((prev) => new Set(prev).add(memberName));
  };

  const teamMembers = [
    {
      name: "Alessandra Nicole Claur",
      profile: "alessandra-profile.jpg",
      linkedinHandle: "alessandra-claur",
      githubHandle: "alessandraclaur",
    },
    {
      name: "Mitzi Vera Escartin",
      profile: "mitzi-profile.jpg",
      linkedinHandle: "mitzi-vera",
      githubHandle: "mitzi-vera",
    },
    {
      name: "Lulubelle Fontelo",
      profile: "lulubelle-profile.jpg",
      linkedinHandle: "lulubellefontelo",
      githubHandle: "LulubelleF",
    },
    {
      name: "Gabriel Ira Siwa",
      profile: "gabriel-profile.jpg",
      linkedinHandle: "gabrielsiwa",
      githubHandle: "GabrielSiwa",
    },
    {
      name: "Bryan Benedict Teruel",
      profile: "bryan-profile.jpg",
      linkedinHandle: "benteruel",
      githubHandle: "BryanTeruel",
    },
  ];

  return (
    <section
      id="team"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-eyemo/20 border-b border-gray-700"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 bg-eyemo rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-green rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-eyemo/30 rounded-full blur-xl animate-pulse delay-500" />
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Image
              src="/images/coffee_shop_logo.png"
              alt="Coffee Shop Logo"
              width={192}
              height={192}
              className="mx-auto rounded-full shadow-lg"
              priority
            />
          </div>
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight"
          >
            The Team Behind{" "}
            <span className="bg-green-400 bg-clip-text text-transparent">
              EyeMo
            </span>
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            A passionate group of researchers, engineers, and designers
            dedicated to making technology more accessible through innovative
            voice-controlled solutions.
          </motion.p>
        </div>

        {/* Team Members Grid - First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {teamMembers.slice(0, 3).map((member, index) => (
            <motion.div
              key={index}
              initial={{ y: 40, opacity: 0, scale: 0.9 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-eyemo/20 to-green-500/20 rounded-3xl blur-lg group-hover:blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

              <div className="relative bg-gray-800/40 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 hover:border-eyemo/50 transition-all duration-500 hover:shadow-2xl hover:shadow-eyemo/10">
                <div className="text-center">
                  <div className="relative w-28 h-28 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-eyemo to-green-400 rounded-full animate-pulse" />
                    <div
                      className="absolute inset-1 rounded-full overflow-hidden transition-transform duration-500
        {member.name === 'Bryan Benedict Teruel' ? ' group-hover:scale-500' : ''}"
                    >
                      {!imageErrors.has(member.name) ? (
                        <Image
                          src={`/images/${member.profile}`}
                          alt={member.name}
                          width={112}
                          height={112}
                          className={`w-full h-full object-cover rounded-full transition-transform duration-500${
                            member.name === "Bryan Benedict Teruel"
                              ? " scale-110"
                              : ""
                          }`}
                          onError={() => handleImageError(member.name)}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-eyemo to-green-400 rounded-full flex items-center justify-center">
                          <span className="text-white text-3xl font-bold">
                            {member.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-6 group-hover:text-eyemo transition-colors duration-300">
                    {member.name}
                  </h3>

                  {/* Social Links */}
                  <div className="flex justify-center gap-4">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      href={`https://linkedin.com/in/${member.linkedinHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-all duration-300 shadow-lg hover:shadow-blue-500/20"
                    >
                      <FaLinkedin size={20} />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      href={`https://github.com/${member.githubHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-gray-700 text-white rounded-xl hover:bg-gray-600 transition-all duration-300 shadow-lg hover:shadow-gray-500/20"
                    >
                      <FaGithub size={20} />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12 max-w-4xl mx-auto">
          {teamMembers.slice(3).map((member, index) => (
            <motion.div
              key={index + 3}
              initial={{ y: 40, opacity: 0, scale: 0.9 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-eyemo/20 to-green-500/20 rounded-3xl blur-lg group-hover:blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

              <div className="relative bg-gray-800/40 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 hover:border-eyemo/50 transition-all duration-500 hover:shadow-2xl hover:shadow-eyemo/10">
                <div className="text-center">
                  <div className="relative w-28 h-28 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-eyemo to-green-400 rounded-full animate-pulse" />
                    <div
                      className="absolute inset-1 rounded-full overflow-hidden transition-transform duration-500
        {member.name === 'Bryan Benedict Teruel' ? ' group-hover:scale-110' : ''}"
                    >
                      {!imageErrors.has(member.name) ? (
                        <Image
                          src={`/images/${member.profile}`}
                          alt={member.name}
                          width={112}
                          height={112}
                          className={`w-full h-full object-cover rounded-full transition-transform duration-500${
                            member.name === "Bryan Benedict Teruel"
                              ? " scale-250"
                              : ""
                          }`}
                          onError={() => handleImageError(member.name)}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-eyemo to-green-400 rounded-full flex items-center justify-center">
                          <span className="text-white text-3xl font-bold">
                            {member.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-6 group-hover:text-eyemo transition-colors duration-300">
                    {member.name}
                  </h3>

                  {/* Social Links */}
                  <div className="flex justify-center gap-4">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      href={`https://linkedin.com/in/${member.linkedinHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-all duration-300 shadow-lg hover:shadow-blue-500/20"
                    >
                      <FaLinkedin size={20} />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      href={`https://github.com/${member.githubHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-gray-700 text-white rounded-xl hover:bg-gray-600 transition-all duration-300 shadow-lg hover:shadow-gray-500/20"
                    >
                      <FaGithub size={20} />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Research & Development */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-eyemo/10 to-green-400/10 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="relative bg-gray-800/30 backdrop-blur-xl border border-eyemo/30 rounded-3xl p-10 hover:border-eyemo/50 transition-all duration-500">
            <div className="grid md:grid-cols-2 gap-10">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gray-700/20 rounded-2xl p-6 border border-gray-600/30 hover:border-eyemo/40 transition-all duration-300"
              >
                <h4 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-eyemo/20 rounded-lg flex items-center justify-center">
                    <Brain className="w-5 h-5 text-eyemo" />
                  </div>
                  Azure Integration
                </h4>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-eyemo rounded-full mt-2 flex-shrink-0" />
                    Computer Vision API for OCR and scene analysis
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-eyemo rounded-full mt-2 flex-shrink-0" />
                    Speech Services for voice commands and TTS
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-eyemo rounded-full mt-2 flex-shrink-0" />
                    Location Services for GPS conversion
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-eyemo rounded-full mt-2 flex-shrink-0" />
                    Real-time processing and response
                  </li>
                </ul>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gray-700/20 rounded-2xl p-6 border border-gray-600/30 hover:border-eyemo/40 transition-all duration-300"
              >
                <h4 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-eyemo/20 rounded-lg flex items-center justify-center">
                    <Code className="w-5 h-5 text-eyemo" />
                  </div>
                  Mobile Development
                </h4>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-eyemo rounded-full mt-2 flex-shrink-0" />
                    React Native (Expo) cross-platform development
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-eyemo rounded-full mt-2 flex-shrink-0" />
                    Tap to-activate
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-eyemo rounded-full mt-2 flex-shrink-0" />
                    Voice-only interface design
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-eyemo rounded-full mt-2 flex-shrink-0" />
                    Accessibility compliance and testing
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
