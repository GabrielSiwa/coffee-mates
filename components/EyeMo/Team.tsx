"use client";

import { motion } from "framer-motion";
import { Users, Brain, Code, Coffee } from "lucide-react";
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
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-black"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2  px-4 py-2 mb-4"
          >
            <Image
              src="/images/coffee_shop_logo.png"
              alt="Coffee Mates Logo"
              width={192}
              height={192}
              className="object-cover w-full h-full rounded-full"
            />
          </motion.div>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            The Team Behind EyeMo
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

        {/* Team Members Grid - First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {teamMembers.slice(0, 3).map((member, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 group"
            >
              <div className="text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 bg-gradient-to-r from-purple-500 to-blue-500 p-1">
                  {!imageErrors.has(member.name) ? (
                    <Image
                      src={`/images/${member.profile}`}
                      alt={member.name}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover rounded-full"
                      onError={() => handleImageError(member.name)}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {member.name}
                </h3>

                {/* Social Links - Same as POTS */}
                <div className="flex justify-center gap-3 pt-4">
                  <a
                    href={`https://linkedin.com/in/${member.linkedinHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-200 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <FaLinkedin size={32} />
                  </a>
                  <a
                    href={`https://github.com/${member.githubHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <FaGithub size={32} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mb-16 max-w-4xl mx-auto">
          {teamMembers.slice(3).map((member, index) => (
            <motion.div
              key={index + 3}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 group"
            >
              <div className="text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 bg-gradient-to-r from-purple-500 to-blue-500 p-1">
                  {!imageErrors.has(member.name) ? (
                    <Image
                      src={`/images/${member.profile}`}
                      alt={member.name}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover rounded-full"
                      onError={() => handleImageError(member.name)}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {member.name}
                </h3>

                {/* Social Links - Same as POTS */}
                <div className="flex justify-center gap-3 pt-4">
                  <a
                    href={`https://linkedin.com/in/${member.linkedinHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-200 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <FaLinkedin size={32} />
                  </a>
                  <a
                    href={`https://github.com/${member.githubHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <FaGithub size={32} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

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
