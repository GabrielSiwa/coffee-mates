"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Clock, TrendingDown, AlertCircle } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";
import { GiRotaryPhone } from "react-icons/gi";
import { FaFax } from "react-icons/fa";
import { MdFax } from "react-icons/md";

export default function ProblemSection() {
  const timeline = [
    {
      year: "1876",
      tech: "The Telephone",
      icon: GiRotaryPhone,
      color: "text-gray-600",
    },
    {
      year: "1964",
      tech: "The Fax Machine",
      icon: FaFax,
      color: "text-gray-400 ",
    },
    {
      year: "2025",
      tech: "Still fax machines?",
      icon: MdFax,
      color: "text-red-500",
    },
  ];

  const problems = [
    { icon: Clock, title: "Delays", desc: "Slow manual processes" },
    { icon: AlertCircle, title: "Errors", desc: "Human mistakes in tracking" },
    {
      icon: TrendingDown,
      title: "Inefficiency",
      desc: "Outdated communication",
    },
  ];
  
  return (
    <section className="section-padding bg-[#03203d]" id="problem">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-8">
          <AnimateOnScroll animation="fadeIn">
            <div className="section-header bg-red-900/80 text-red-400 s">
              <AlertTriangle size={32} />
              The Challenge
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slideUp" delay={0.1}>
            <h2 className="section-subheader">
              <span className="text-red-500">Outdated</span>{" "}
              <span className="text-white">Systems</span>
            </h2>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slideUp" delay={0.2}>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              From historical communication to modern frustrations
            </p>
          </AnimateOnScroll>
        </div>

        {/* Main Problem Statement */}
        <AnimateOnScroll animation="scaleIn" delay={0.3}>
          <div className="text-center mb-12">
            <motion.div
              className="inline-block bg-gradient-to-r from-red-500 to-orange-500 text-white p-8 rounded-3xl shadow-2xl max-w-2xl mx-auto"
              whileHover={{
                rotate: [-1, 1, -1, 0],
                transition: { duration: 0.5 },
              }}
            >
              <AlertTriangle className="w-12 h-12 mx-auto mb-4" />
              <p className="text-2xl font-bold mb-2">
                "We don't want telephone's ringing!"
              </p>
              <p className="text-lg opacity-90">
                Manual communication creates chaos in pharmacy operations
              </p>
            </motion.div>
          </div>
        </AnimateOnScroll>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {timeline.map((item, idx) => (
              <AnimateOnScroll
                key={idx}
                animation="slideUp"
                delay={0.4 + idx * 0.1}
              >
                <motion.div
                  className="card-primary p-6 text-center group hover:scale-105 transition-all duration-300"
                  whileHover={{ y: -8 }}
                >
                  <div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center shadow-lg ${
                      idx === 2
                        ? "bg-gradient-to-r from-red-500 to-orange-500"
                        : "bg-gray-700"
                    }`}
                  >
                    <item.icon
                      className={`w-8 h-8 ${
                        idx === 2 ? "text-white" : item.color
                      }`}
                    />
                  </div>
                  <div className={`text-2xl font-bold ${item.color} mb-2`}>
                    {item.year}
                  </div>
                  <div className="text-lg font-semibold text-white">
                    {item.tech}
                  </div>
                </motion.div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
          {problems.map((problem, idx) => (
            <AnimateOnScroll
              key={idx}
              animation="slideUp"
              delay={0.7 + idx * 0.1}
            >
              <motion.div
                className="card-primary p-6 text-center group hover:scale-105 transition-all duration-300"
                whileHover={{ y: -8 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <problem.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {problem.title}
                </h3>
                <p className="text-gray-100">{problem.desc}</p>
              </motion.div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Call to Action */}
        <AnimateOnScroll animation="fadeIn" delay={1}>
          <div className="text-center">
            <p className="text-xl text-gray-100 max-w-3xl mx-auto leading-relaxed">
              Manual communication via telephone and fax machines leads to
              delays, errors, and frustration.
              <span className="text-orange font-semibold">
                {" "}
                It's time to revolutionize compounding operations with a modern
                system.
              </span>
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
