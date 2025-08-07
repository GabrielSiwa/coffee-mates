"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Code, Database, Shield, Users, BarChart3, Coffee } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";
import { CgInfinity } from "react-icons/cg";
 
const teamMembers = [
  {
    name: "Alessandra Nicole Claur",
    role: "Lead Quality Assurance",
    profile: "alessandra-profile.jpg",
    linkedinHandle: "alessandra-claur",
    githubHandle: "alessandraclaur",
    bio: "Ensuring the highest standards of quality and reliability in our pharmacy tracking system.",
    skills: [
      "Quality Assurance",
      "Testing",
      "Process Improvement",
      "Documentation",
    ],
    achievements: ["QA Leadership", "Testing Expertise"],
    icon: Shield,
    color: "bg-purple-500",
  },
  {
    name: "Lulubelle Fontelo",
    role: "Database Administrator",
    profile: "lulubelle-profile.jpg",
    linkedinHandle: "lulubellefontelo",
    githubHandle: "LulubelleF",
    bio: "Managing and optimizing database systems for seamless pharmacy order tracking.",
    skills: [
      "Database Design",
      "NoSQL",
      "Data Management",
      "Performance Tuning",
    ],
    achievements: ["Database Architecture", "Data Security"],
    icon: Database,
    color: "bg-cyan-500",
  },
  {
    name: "Gabriel Ira Siwa",
    role: "Lead Developer",
    profile: "gabriel-profile.jpg",
    linkedinHandle: "gabrielsiwa",
    githubHandle: "GabrielSiwa",
    bio: "Leading the development of innovative pharmacy tracking solutions and system architecture.",
    skills: ["Full-Stack Development", "System Architecture"],
    achievements: ["Technical Leadership", "System Design"],
    icon: Code,
    color: "bg-green-500",
  },
  {
    name: "Bryan Benedict Teruel",
    role: "Project Manager",
    profile: "bryan-profile.jpg",
    linkedinHandle: "benteruel",
    githubHandle: "BryanTeruel",
    bio: "Coordinating project development and ensuring timely delivery of pharmacy solutions.",
    skills: ["Project Management", "Agile", "Team Coordination", "Planning"],
    achievements: ["Project Leadership", "Team Management"],
    icon: Users,
    color: "bg-orange",
  },
  {
    name: "Mitzi Vera Escartin",
    role: "Business Analyst",
    profile: "mitzi-profile.jpg",
    linkedinHandle: "mitzi-vera",
    githubHandle: "mitzi-vera",
    bio: "Analyzing business requirements and translating them into effective pharmacy solutions.",
    skills: ["Business Analysis", "Requirements Gathering"],
    achievements: ["Business Strategy", "Process Optimization"],
    icon: BarChart3,
    color: "bg-indigo-500",
  },
];

export default function TeamSection() {
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());

  const handleImageError = (memberName: string) => {
    setImageErrors((prev) => new Set([...prev, memberName]));
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("");
  };

  return (
    <section className="section-padding bg-[#03203d]" id="team">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-4 mt-4">
          <AnimateOnScroll animation="fadeIn">
            {/* Logo Container */}
            <div className="mb-8">
              <div className="w-48 h-48 mx-auto rounded-full overflow-hidden bg-gray-800 border border-gray-700 flex items-center justify-center">
                <Image
                  src="/images/coffee_shop_logo.png"
                  alt="Coffee Mates Logo"
                  width={192}
                  height={192}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
            <div>
              <p>
                Visit the website{" "}
                <a
                  href="https://integrum-pots-cbeugbc6ewafd4gp.canadacentral-01.azurewebsites.net/"
                  className="text-blue-400 underline"
                >
                  Click Here!
                </a>
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-white px-4 py-2 text-sm font-medium mb-2">
              Meet the Coffee Mates
            </div>
            <h2 className="text-4xl font-bold text-gray-200 mb-6">
              The Team Behind <span className="text-orange">POTS</span>
            </h2>
            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto">
              A dedicated group of software developer students passionate about
              revolutionizing pharmacy operations through innovative technology
              solutions.
            </p>
          </AnimateOnScroll>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16">
          {teamMembers.map((member, index) => (
            <AnimateOnScroll
              key={member.name}
              animation="slideUp"
              delay={index * 0.1}
            >
              <motion.div
                className="card-hover p-6 text-center h-full"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {/* Profile Image */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                    {imageErrors.has(member.name) ? (
                      <div
                        className={`w-full h-full ${member.color} flex items-center justify-center text-white font-bold text-lg`}
                      >
                        {getInitials(member.name)}
                      </div>
                    ) : (
                      <Image
                        src={`/images/${member.profile}`}
                        alt={member.name}
                        width={128}
                        height={128}
                        className="w-full h-full object-cover"
                        onError={() => handleImageError(member.name)}
                      />
                    )}
                  </div>

                  {/* Role Icon */}
                  <div
                    className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 ${member.color} p-2 rounded-full shadow-lg`}
                  >
                    <member.icon className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Member Info */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-white text-nowrap mb-2">
                      {member.name}
                    </h3>
                    <p className="text-sm text-blue-300 font-medium">
                      {member.role}
                    </p>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {member.bio}
                  </p>

                  {/* Skills */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1 justify-center">
                      {member.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 bg-orange/10 text-orange text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex justify-center gap-3 pt-2">
                    <a
                      href={`https://linkedin.com/in/${member.linkedinHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white text-navy rounded-lg hover:bg-navy/20 transition-colors"
                    >
                      <FaLinkedin size={32} />
                    </a>
                    <a
                      href={`https://github.com/${member.githubHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <FaGithub size={32} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Team Stats */}
        <AnimateOnScroll animation="fadeIn" delay={0.6}>
          <div className="bg-clean rounded-2xl p-8 border border-gray-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-300 mb-1">5</div>
                <div className="text-xl text-gray-600">Team Members</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange mb-1">12+</div>
                <div className="text-xl text-gray-600">Weeks Development</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green mb-1">100%</div>
                <div className="text-xl  text-gray-600">Dedicated</div>
              </div>
              <div>
                <div className=" flex justify-center text-3xl font-bold text-[#dbc1ac] items-center mb-1">
                  <CgInfinity />
                </div>
                <div className="text-xl text-gray-600">Coffee Consumed</div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
