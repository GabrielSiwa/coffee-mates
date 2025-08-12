"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Shield,
  Zap,
  Clock,
  Monitor,
  Database,
  ArrowRight,
  Play,
} from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center section-padding overflow-hidden bg-[#03203d]"
      id="hero"
    >
      {/* Simple background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 border border-gray-400/30 dark:border-gray-600/20 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 border border-gray-300/20 dark:border-gray-700/20 rounded-full"></div>
      </div>

      <div className="container-max relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* <AnimateOnScroll animation="fadeIn">
              {/* <div className="flex justify-center">
                {/* <div className="section-header bg-orange">
                  <Zap size={32} />
                  Revolutionary Pharmacy Solution
                </div> */}
            {/* </div> */}
            {/* </AnimateOnScroll>  */}

            <AnimateOnScroll animation="slideUp" delay={0.1}>
              <h1 className="text-4xl text-center md:text-6xl font-bold leading-tight ">
                PHARMACY ORDER
                <br />
                <span className="text-orange">TRACKING SYSTEM</span>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slideUp" delay={0.2}>
              <div className="text-center lg:text-left">
                {/* <div className="text-2xl lg:text-3xl font-bold mb-4">
                  <span className="text-red-500">From fax</span>
                  <span className="text-orange mx-3">to</span>
                  <span className="text-green-400">fast</span>
                </div> */}
                <p className="text-xl text-gray-200">
                  <span className="text-orange">Pharmacy </span>
                  <span className="text-orange">Order </span>
                  in Real Time.
                </p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slideUp" delay={0.3}>
              <p className="text-lg text-gray-700 dark:text-gray-300 max-w-xl">
                Transform your compounding operations with our cutting-edge
                tracking system that eliminates delays and increases
                transparency.
              </p>
            </AnimateOnScroll>

            {/* Feature Pills */}
            <AnimateOnScroll animation="slideUp" delay={0.4}>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-gray-100/80 dark:bg-gray-800/50 px-4 py-2 rounded-full">
                  <Shield size={16} className="text-green" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Secure
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-gray-100/80 dark:bg-gray-800/50 px-4 py-2 rounded-full">
                  <Zap size={16} className="text-orange" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Fast
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-gray-100/80 dark:bg-gray-800/50 px-4 py-2 rounded-full">
                  <Clock size={16} className="text-blue" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Scalable
                  </span>
                </div>
              </div>
            </AnimateOnScroll>

            {/* CTAs */}
            <AnimateOnScroll animation="slideUp" delay={0.5}>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection("demo")}
                  className="bg-orange hover:bg-orange/90 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 justify-center transition-colors"
                >
                  View Live System Demo
                  <ArrowRight size={20} />
                </button>
                <button
                  onClick={() => scrollToSection("tech-stack")}
                  className="bg-transparent border-2 border-navy text-navy hover:bg-navy hover:text-white dark:border-gray-300 dark:text-gray-300 dark:hover:bg-gray-300 dark:hover:text-gray-900 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 justify-center transition-colors"
                >
                  <Play size={20} />
                  See How It Works
                </button>
              </div>
            </AnimateOnScroll>
          </div>
          {/* Right Content - POTS Image */}
          <AnimateOnScroll animation="fadeIn" delay={0.6}>
            <div className="flex justify-center">
              <div className="relative max-w-lg w-full">
                {/* POTS Image Container */}
                <div className="relative">
                  <Image
                    src="/images/tracking-picture.png"
                    alt="POTS - Pharmacy Order Tracking System"
                    width={500}
                    height={400}
                    className="w-full h-auto rounded-2xl shadow-2xl"
                    priority
                  />

                  {/* Floating Accent Elements */}
                  <motion.div
                    className="absolute -top-4 -right-4 bg-orange text-white p-3 rounded-full shadow-lg"
                    animate={{ rotate: [0, 360] }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <Zap size={20} />
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-4 -left-4 bg-green text-white p-2 rounded-full shadow-lg"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Shield size={18} />
                  </motion.div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
