"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, Calendar, MapPin, Sparkles, GraduationCap } from "lucide-react";

const experiences = [
  {
    title: "Senior FullStack Engineer",
    company: "Asseco",
    location: "Remote",
    period: "Mar 2023 – Jun 2025",
    duration: "2+ years",
    description:
      "Building numerous projects in finance, e-store, and medical sectors as a FullStack developer.",
    achievements: [
      "Spearheaded the development of scalable web applications, leading a dynamic team through the entire software development lifecycle",
      "Proficiently utilized JavaScript frameworks (React, Next.js, Vue.js, Angular) for front-end development",
      "Collaborated with UI/UX designers and product managers to translate business requirements into technical solutions",
      "Contributed to open-source projects related to React and Node.js",
    ],
    technologies: ["React", "Next.js", "Vue.js", "Node.js", "TypeScript"],
    color: "from-primary-500 to-cyan-500",
  },
  {
    title: "FullStack Developer",
    company: "Allegro",
    location: "Poland",
    period: "Jan 2021 – Jan 2023",
    duration: "2 years",
    description:
      "Specialized in developing electronic store websites using the MERN Stack.",
    achievements: [
      "Mastered back-end development with Node.js and ExpressJS, creating robust server-side applications",
      "Played a pivotal role in integrating RESTful services and APIs, enhancing application functionality",
      "Pioneered the implementation of Agile methodologies, improving project delivery times by 25%",
      "Mentored junior developers, sharing expertise in JavaScript frameworks and development best practices",
    ],
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
    color: "from-orange-500 to-red-500",
  },
];

const education = {
  degree: "Associate's Degree",
  field: "Computer Engineering",
  institution: "Polytechnic College of Kherson",
  location: "Ukraine",
  period: "Jun 2013 – May 2017",
};

function TimelineItem({ exp, index, isLast }: { exp: typeof experiences[0]; index: number; isLast: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`relative flex md:justify-${isEven ? "start" : "end"} w-full mb-12 md:mb-16`}
    >
      {/* Timeline Dot with Animation */}
      <motion.div
        className="absolute left-0 md:left-1/2 transform -translate-x-1/2 z-20"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
      >
        <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${exp.color} border-4 border-dark-300`}>
          <motion.div
            className={`absolute inset-0 rounded-full bg-gradient-to-r ${exp.color}`}
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* Content Card */}
      <motion.div
        className={`ml-8 md:ml-0 md:w-[calc(50%-40px)] ${isEven ? "" : "md:ml-auto"}`}
        whileHover={{ y: -5 }}
      >
        <div className="p-6 md:p-8 group relative overflow-hidden rounded-2xl bg-dark-100/80 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-colors duration-300">
          {/* Subtle top accent line */}
          <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${exp.color} opacity-60`} />

          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4 relative">
            <div>
              <motion.h3
                className="text-xl font-bold text-white mb-1"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: index * 0.2 + 0.3 }}
              >
                {exp.title}
              </motion.h3>
              <motion.div
                className="flex items-center gap-2 text-primary-400 font-medium"
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ delay: index * 0.2 + 0.4 }}
              >
                <Building2 size={16} />
                <span>{exp.company}</span>
              </motion.div>
            </div>
            <div className="text-right">
              <motion.div
                className="flex items-center gap-2 text-gray-300 text-sm"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: index * 0.2 + 0.5 }}
              >
                <Calendar size={14} />
                <span>{exp.period}</span>
              </motion.div>
              <motion.div
                className="flex items-center gap-2 text-gray-400 text-sm mt-1"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: index * 0.2 + 0.6 }}
              >
                <MapPin size={14} />
                <span>{exp.location}</span>
              </motion.div>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-300 mb-4">{exp.description}</p>

          {/* Achievements */}
          <ul className="space-y-2 mb-6">
            {exp.achievements.map((achievement, achIndex) => (
              <motion.li
                key={achIndex}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ delay: index * 0.2 + 0.4 + achIndex * 0.1 }}
                className="flex items-start gap-2 text-gray-300 text-sm group/item"
              >
                <motion.span
                  className={`text-transparent bg-clip-text bg-gradient-to-r ${exp.color} mt-1`}
                  whileHover={{ scale: 1.2 }}
                >
                  •
                </motion.span>
                <span className="group-hover/item:text-gray-300 transition-colors">{achievement}</span>
              </motion.li>
            ))}
          </ul>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
            {exp.technologies.map((tech, techIndex) => (
              <motion.span
                key={techIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.2 + 0.6 + techIndex * 0.05 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-3 py-1 bg-dark-200 border border-white/10 rounded-md text-xs font-semibold cursor-default hover:border-primary-500/30 transition-colors"
              >
                <span className="text-primary-300">{tech}</span>
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-200/70" />
      <motion.div
        className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary-500/5 rounded-full blur-3xl"
        animate={{ x: [-20, 20, -20], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isHeaderInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="text-primary-400" size={20} />
            <span className="text-primary-400 font-mono text-sm tracking-wider">
              WORK EXPERIENCE
            </span>
            <Sparkles className="text-primary-400" size={20} />
          </motion.div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Professional{" "}
            <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            4+ years of building production-grade applications for leading tech companies.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Timeline Line with Animation */}
            <motion.div
              className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-px h-full"
              style={{
                background: "linear-gradient(to bottom, #0ea5e9, #06b6d4, transparent)",
              }}
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
            />

            {experiences.map((exp, index) => (
              <TimelineItem
                key={index}
                exp={exp}
                index={index}
                isLast={index === experiences.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Education */}
        <motion.div
          className="max-w-4xl mx-auto mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.h3
            className="text-2xl font-bold text-white mb-8 text-center flex items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <GraduationCap className="text-primary-400" />
            Education
          </motion.h3>
          <motion.div
            className="p-6 md:p-8 relative overflow-hidden group rounded-2xl bg-dark-100/80 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-colors duration-300"
            whileHover={{ y: -5 }}
          >
            {/* Subtle top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-green-500 to-emerald-500 opacity-60" />

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative">
              <div className="flex items-center gap-4">
                <motion.div
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 flex items-center justify-center"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <GraduationCap size={24} className="text-green-400" />
                </motion.div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">
                    {education.degree} in {education.field}
                  </h4>
                  <p className="text-primary-300 font-medium">{education.institution}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-gray-300 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar size={14} />
                  <span>{education.period}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={14} />
                  <span>{education.location}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
