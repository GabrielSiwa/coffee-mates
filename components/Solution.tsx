"use client";

import { motion, useReducedMotion, easeOut } from "framer-motion";
import {
  Building2,
  Users,
  Eye,
  BarChart3,
  Shield,
  Clock,
  CheckCircle,
  TrendingUp,
  Zap,
  FlaskConical,
  ArrowRight,
  Play,
} from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const solutions = [
  {
    icon: Building2,
    title: "Pharmacy Accounts",
    description:
      "Secure login and access to view, track, and manage orders made by pharmacies.",
    features: [
      "Secure Authentication",
      "Order Management",
      "Real-time Updates",
    ],
    iconBg: "bg-blue",
  },
  {
    icon: Users,
    title: "Employee Accounts",
    description:
      "Staff can log in, view orders assigned to them, and update tracking statuses.",
    features: ["Role-based Access", "Task Assignment", "Status Updates"],
    iconBg: "bg-orange",
  },
  {
    icon: Eye,
    title: "Order Tracking for Everyone",
    description:
      "Centralized view of all orders with filters and progress indicators.",
    features: [
      "Centralized Dashboard",
      "Advanced Filters",
      "Progress Tracking",
    ],
    iconBg: "bg-green",
  },
  {
    icon: BarChart3,
    title: "Multi-Stage Tracking View",
    description:
      "Track orders through multiple processing stages with timestamps and visibility.",
    features: [
      "Multi-stage Workflow",
      "Timestamp Logging",
      "Complete Visibility",
    ],
    iconBg: "bg-purple-500",
  },
];

const benefits = [
  {
    icon: Clock,
    label: "75%",
    desc: "Faster Order Processing",
    color: "text-blue-600",
    bgColor: "bg-blue",
  },
  {
    icon: Shield,
    label: "99.9%",
    desc: "Security Uptime",
    color: "text-green-600",
    bgColor: "bg-green",
  },
  {
    icon: CheckCircle,
    label: "Zero",
    desc: "Manual Errors",
    color: "text-orange-600",
    bgColor: "bg-orange",
  },
  {
    icon: TrendingUp,
    label: "300%",
    desc: "Efficiency Gain",
    color: "text-purple-600",
    bgColor: "bg-purple-500",
  },
];

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

export default function SolutionSection() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: {
      y: 40,
      opacity: 0,
      scale: 0.9,
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: easeOut,
      },
    },
  };

  const statsVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: easeOut,
      },
    },
  };

  return (
    <section className="section-padding bg-[#03203d] text-white" id="solution">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-16">
          <AnimateOnScroll animation="fadeIn">
            <div className="inline-flex items-center gap-2 bg-orange text-white px-6 py-3 rounded-full text-md font-semibold mb-8 shadow-lg">
              <FlaskConical size={32} />
              Our Solution
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slideUp" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white leading-tight">
              <span className="text-red-500">From fax</span>
              <span className="text-orange mx-3">to</span>
              <span className="text-green-400">fast</span>
              <br />
              Modern Compounding Operations
            </h2>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slideUp" delay={0.2}>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium">
              A digital-hosted platform that allows pharmacies to place, view,
              and track orders while allowing employees to update statuses
              throughout fulfillment.
            </p>
          </AnimateOnScroll>
        </div>

        {/* Solution Cards Grid - Fixed Height */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
        >
          {solutions.map((solution, idx) => (
            <motion.div key={idx} variants={cardVariants} className="group">
              <motion.div
                className={`relative overflow-hidden rounded-3xl bg-gray-900/50 p-10 h-96 flex flex-col transition-all duration-500 backdrop-blur-sm`}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -12,
                        scale: 1.03,
                        boxShadow: "0 35px 80px rgba(245, 158, 11, 0.3)",
                      }
                }
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {/* Background Gradient Overlay */}
                <div
                  className={`absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Enhanced Icon with better spacing */}
                <div className="relative mb-6">
                  <motion.div
                    className={`w-16 h-16 ${solution.iconBg} rounded-2xl flex items-center justify-center shadow-lg`}
                    whileHover={
                      shouldReduceMotion ? {} : { rotate: 8, scale: 1.15 }
                    }
                    transition={{ duration: 0.3 }}
                  >
                    <solution.icon className="w-8 h-8 text-white" />
                  </motion.div>
                </div>

                {/* Title with improved styling */}
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-orange transition-colors duration-400">
                  {solution.title}
                </h3>

                {/* Description with better readability */}
                <p className="text-lg text-gray-300 mb-6 leading-relaxed flex-1">
                  {solution.description}
                </p>

                {/* Features List with enhanced styling */}
                <ul className="space-y-3">
                  {solution.features.map((feature, featureIdx) => (
                    <motion.li
                      key={featureIdx}
                      className="flex items-center gap-3 text-gray-200 text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + featureIdx * 0.1 }}
                    >
                      <CheckCircle className="w-4 h-4 text-green flex-shrink-0" />
                      <span className="font-medium">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Subtle hover indicator */}
                <motion.div
                  className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ scale: 0.8 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <ArrowRight className="w-6 h-6 text-orange" />
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Testing Results Section
        <AnimateOnScroll animation="slideUp" delay={0.4}>
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-white mb-4">
              <span className="text-orange">Testing</span> Results
            </h3>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Measurable improvements that transform compounding operations
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          >
            {benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                variants={statsVariants}
                className="text-center group bg-gray-900/50 rounded-3xl p-8 shadow-2xl border border-gray-800 hover:shadow-orange/20 transition-all duration-500 backdrop-blur-sm"
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        scale: 1.08,
                        y: -8,
                        boxShadow: "0 25px 50px rgba(245, 158, 11, 0.2)",
                      }
                }
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className={`w-16 h-16 ${benefit.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                  whileHover={
                    shouldReduceMotion ? {} : { rotate: 12, scale: 1.1 }
                  }
                  transition={{ duration: 0.3 }}
                >
                  <benefit.icon className="w-8 h-8 text-white" />
                </motion.div>

                <motion.div
                  className="text-4xl font-bold text-orange mb-3"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{
                    delay: 0.6 + idx * 0.1,
                    type: "spring",
                    stiffness: 200,
                  }}
                >
                  {benefit.label}
                </motion.div>

                <div className="text-lg text-gray-300 font-semibold">
                  {benefit.desc}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimateOnScroll>

        {/* Enhanced Call to Action */}
        {/* <AnimateOnScroll animation="slideUp" delay={0.6}>
          <motion.div
            className="text-center bg-gradient-to-r from-orange to-blue rounded-3xl p-12 shadow-2xl"
            whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <h4 className="text-3xl font-bold text-white mb-6">
              Curious how it works in real time? 👋
            </h4>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              See our Pharmacy Order Tracking System in action and discover how
              we're revolutionizing pharmacy operations.
            </p>

            <motion.button
              onClick={() => scrollToSection("demo")}
              className="inline-flex items-center gap-3 bg-white text-navy px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
              whileHover={shouldReduceMotion ? {} : { scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Play className="w-6 h-6" />
              Jump to Demo
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </AnimateOnScroll> */}
      </div>
    </section>
  );
}
