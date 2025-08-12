"use client";

import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaMicrosoft,
  FaTrello,
  FaGoogle,
  FaDiscord,
} from "react-icons/fa";
import { GiArtificialIntelligence as RobotIcon } from "react-icons/gi";
import {
  SiNextdotjs,
  SiMongodb,
  SiMongoose,
  SiPyup,
  SiFormik,
  SiVercel,
} from "react-icons/si";
import { Code, Database, Cloud, Users as UsersIcon } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";
import Tooltip from "./Tooltip";
import { VscAzure } from "react-icons/vsc";

export default function TechStackSection() {
  const techCategories = [
    {
      title: "Frontend",
      icon: Code,
      color: "from-pharmacy-blue to-blue-600",
      bgColor: "from-blue-50 to-pharmacy-blue/10",
      technologies: [
        {
          icon: FaReact,
          name: "React",
          desc: "Modern UI library for interactive interfaces",
        },
        { icon: SiPyup, name: "Yup", desc: "Schema validation for forms" },
        { icon: SiFormik, name: "Formik", desc: "Build forms without tears" },
      ],
    },
    {
      title: "Backend",
      icon: Database,
      color: "from-pharmacy-orange to-orange-600",
      bgColor: "from-orange-50 to-pharmacy-orange/10",
      technologies: [
        {
          icon: SiNextdotjs,
          name: "Next.js",
          desc: "Full-stack React framework",
        },
        {
          icon: FaNodeJs,
          name: "Node.js",
          desc: "Server-side JavaScript runtime",
        },
      ],
    },
    {
      title: "Database",
      icon: FaDatabase,
      color: "from-green-500 to-emerald-600",
      bgColor: "from-green-50 to-green-100",
      technologies: [
        {
          icon: SiMongodb,
          name: "MongoDB",
          desc: "NoSQL database for modern apps",
        },
        { icon: SiMongoose, name: "Mongoose", desc: "MongoDB object modeling" },
      ],
    },
    {
      title: "Deployment",
      icon: Cloud,
      color: "from-purple-500 to-violet-600",
      bgColor: "from-purple-50 to-purple-100",
      technologies: [
        {
          icon: SiVercel,
          name: "Vercel",
          desc: "Frontend deployment platform",
        },
        { icon: FaMicrosoft, name: "Azure", desc: "Microsoft cloud services" },
      ],
    },
    {
      title: "Project Management",
      icon: UsersIcon,
      color: "from-indigo-500 to-blue-600",
      bgColor: "from-indigo-50 to-indigo-100",
      technologies: [
        { icon: FaTrello, name: "Trello", desc: "Team collaboration tool" },
        { icon: FaDiscord, name: "Discord", desc: "Team communication" },
      ],
    },
    {
      title: "AI Integration",
      icon: RobotIcon,
      color: "from-indigo-500 to-blue-600",
      bgColor: "from-indigo-50 to-indigo-100",
      technologies: [
        {
          icon: VscAzure,
          name: "Content Safety",
          desc: "AI-driven content moderation",
        },
        {
          icon: FaGoogle,
          name: "reCAPTCHA v2",
          desc: "Protects against spam and abuse",
        },
      ],
    },
  ];

  return (
    <section className="section-padding bg-[#03203d]" id="tech-stack">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-16">
          {/* <AnimateOnScroll animation="fadeIn">
            {/* <div className="inline-flex items-center gap-2 text-blue px-6 py-4  text-3xl font-semibold mb-4">
              <Code size={32} />
              Technology Stack
            </div> */}
          {/* </AnimateOnScroll>  */}

          <AnimateOnScroll animation="slideUp" delay={0.1}>
            <h2 className="section-subheader">
              <span className="text-blue inline-flex justify-center items-center gap-3">
                <Code size={32} />
                Powerful Technologies
              </span>
            </h2>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slideUp" delay={0.2}>
            <p className="text-xl text-gray-600 dark:text-gray-100 max-w-2xl mx-auto">
              Built with modern technologies for reliability, performance, and
              scalability
            </p>
          </AnimateOnScroll>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techCategories.map((category, idx) => (
            <AnimateOnScroll key={idx} animation="slideUp" delay={idx * 0.1}>
              <motion.div
                className="card-primary p-8 group hover:scale-[1.02] transition-all duration-300 h-88"
                whileHover={{ y: -8 }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`icon-wrapper bg-gradient-to-r ${category.color}`}
                  >
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-orange">
                    {category.title}
                  </h3>
                </div>

                {/* Technologies */}
                <div className="space-y-4">
                  {category.technologies.map((tech, techIdx) => (
                    <motion.div
                      key={techIdx}
                      className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      whileHover={{ x: 4 }}
                    >
                      <Tooltip content={tech.desc} position="top">
                        <div className="w-8 h-8 flex items-center justify-center text-blue hover:text-orange transition-colors cursor-help">
                          <tech.icon className="w-6 h-6" />
                        </div>
                      </Tooltip>

                      <div>
                        <p className="font-semibold text-gray-800 dark:text-white text-sm">
                          {tech.name}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
