"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Code, Database, Shield, Users, BarChart3, Coffee } from "lucide-react";
import AnimateOnScroll from "../AnimateOnScroll";
import { CgInfinity } from "react-icons/cg";

const teamMembers = [
  {
    name: "Alessandra Nicole Claur",
    role: "Lead Quality Assurance",
    profile: "alessandra-profile.jpg",
    linkedinHandle: "alessandra-claur",
    githubHandle: "alessandraclaur",
    bio: "Ensuring the highest standards of quality and reliability in our pharmacy tracking system.",
    developed: [
      "QA & Test Documents",
      "Employee Account Management",
      "Notifications",
      "ReCAPTCHA",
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
    developed: [
      "Database",
      "Pharmacy Login",
      "Order Details",
      "Pharmacy Reports",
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
    developed: [
      "Codebase",
      "Order Management",
      "Order Tracking",
      "Content Safety",
    ],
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
    developed: [
      "Project Management",
      "APIs",
      "Authentication",
      "Session & Middleware",
      "Security",
    ],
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
    developed: [
      "Business Requirements",
      "Sidebar",
      "My Account updates",
      "Employee Reports",
    ],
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
        <div className="text-center mb-4 mt-4 md:mt-8">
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
            <div className="mb-4">
              <p className="text-gray-100">
                Visit POTS!{" "}
                <a
                  href="https://integrum-pots-cbeugbc6ewafd4gp.canadacentral-01.azurewebsites.net/"
                  className="text-blue-300 underline underline-offset-3 hover:text-orange-300 transition-colors "
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Click Here!
                </a>
              </p>
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">
              The Team Behind Pharmacy Order Tracking System{" "}
              <span className="text-orange">(POTS)</span>
            </h2>
            <p className="text-lg text-gray-100 max-w-3xl mx-auto">
              A dedicated group of software developer students passionate about
              revolutionizing pharmacy operations through innovative technology
              solutions.
            </p>
          </AnimateOnScroll>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8 mt-8">
          {teamMembers.map((member, index) => (
            <AnimateOnScroll
              key={member.name}
              animation="slideUp"
              delay={index * 0.1}
            >
              <motion.div
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 text-center h-full hover:shadow-2xl transition-all duration-300"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {/* Profile Image */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden bg-gray-700">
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
                        width={96}
                        height={96}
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
                  {/* 
                  <p className="text-sm text-gray-100 leading-relaxed">
                    {member.bio}
                  </p> */}

                  {/* Skills */}
                  <div className="space-y-2">
                    <div className="h-48 flex flex-col justify-start items-center ">
                      {member.developed.map((developed) => (
                        <div
                          key={developed}
                          className="text-orange text-sm text-center py-2"
                        >
                          {developed}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex justify-center gap-3 pt-4w">
                    <a
                      href={`https://linkedin.com/in/${member.linkedinHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-200 text-navy rounded-lg hover:bg-navy/20 transition-colors"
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
            </AnimateOnScroll>
          ))}
        </div>

        {/* Team Stats */}
        <AnimateOnScroll animation="fadeIn" delay={0.6}>
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-300 mb-1">5</div>
                <div className="text-xl text-gray-100">Team Members</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange mb-1">12+</div>
                <div className="text-xl text-gray-100">Weeks Development</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green mb-1">100%</div>
                <div className="text-xl text-gray-100">Dedicated</div>
              </div>
              <div>
                <div className="flex justify-center text-3xl font-bold text-[#dbc1ac] items-center mb-1">
                  <CgInfinity />
                </div>
                <div className="text-xl text-gray-100">Coffee Consumed</div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
