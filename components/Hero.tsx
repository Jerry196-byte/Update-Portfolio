"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, MapPin, Sparkles, Code2, Terminal } from "lucide-react";
import dynamic from "next/dynamic";
import GlowingOrb from "./effects/GlowingOrb";
import { AnimatedLetters } from "./effects/AnimatedText";

// Dynamically import TypeWriter to avoid hydration issues
const TypeWriter = dynamic(() => import("./effects/TypeWriter"), {
  ssr: false,
  loading: () => <span className="text-primary-400">Full Stack Developer</span>,
});


const roles = [
  "Full Stack Developer",
  "React Expert",
  "Next.js Specialist",
  "TypeScript Enthusiast",
  "UI/UX Implementer",
];

const techStack = [
  { name: "Next.js", icon: "▲" },
  { name: "React", icon: "⚛" },
  { name: "TypeScript", icon: "TS" },
  { name: "Node.js", icon: "◆" },
  { name: "Supabase", icon: "⚡" },
  { name: "Tailwind", icon: "🎨" },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background Orbs */}
      {mounted && (
        <>
          <GlowingOrb size={500} color="#0ea5e9" className="top-1/4 -left-20" delay={0} />
          <GlowingOrb size={400} color="#06b6d4" className="bottom-1/4 -right-20" delay={1} />
          <GlowingOrb size={300} color="#22d3ee" className="top-1/2 left-1/2 -translate-x-1/2" delay={2} />
        </>
      )}

      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid opacity-20" />

      {/* Radial Gradient Overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(14, 165, 233, 0.15), transparent)",
        }}
      />

      <motion.div
        className="container-custom relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={mounted ? "visible" : "hidden"}
      >
        <div className="max-w-5xl mx-auto text-center">
          {/* Animated Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-dark-100/50 backdrop-blur-xl border border-primary-500/20 rounded-full text-sm"
              whileHover={{ scale: 1.05, borderColor: "rgba(14, 165, 233, 0.5)" }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles size={16} className="text-primary-400" />
              </motion.div>
              <span className="text-gray-200">Available for new opportunities</span>
              <motion.div
                className="w-2 h-2 rounded-full bg-green-400"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>

          {/* Code-style greeting */}
          {/* <motion.div
            variants={itemVariants}
            className="mb-4 font-mono text-sm text-primary-300"
          >
            <span>{'<'}</span>
            <span className="text-cyan-300">Developer</span>
            <span>{' name="'}</span>
          </motion.div> */}

          {/* Main Name with Letter Animation */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-4 drop-shadow-lg"
          >
            {mounted ? (
              <AnimatedLetters
                text="Pavel Tribusnoi"
                className="gradient-text"
                delay={0.8}
              />
            ) : (
              <span className="gradient-text">Pavel Tribusnoi</span>
            )}
          </motion.h1>

          {/* Closing tag */}
          {/* <motion.div
            variants={itemVariants}
            className="mb-6 font-mono text-sm text-primary-300"
          >
            <span>{'" />'}</span>
          </motion.div> */}

          {/* Dynamic Role with TypeWriter */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="text-2xl md:text-3xl lg:text-4xl text-white font-light">
              Senior{" "}
              <span className="text-cyan-300 font-semibold">
                {mounted ? (
                  <TypeWriter words={roles} typingSpeed={80} deletingSpeed={40} />
                ) : (
                  "Full Stack Developer"
                )}
              </span>
            </span>
          </motion.div>

          {/* Location with animated icon */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-2 mb-8 text-gray-300"
          >
            <motion.div
              animate={mounted ? { y: [0, -3, 0] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <MapPin size={18} className="text-primary-400" />
            </motion.div>
            <span>Ukraine • Open to Remote</span>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            I craft{" "}
            <span className="text-white font-medium">modern, scalable applications</span>{" "}
            using cutting-edge technologies. Specialized in{" "}
            <span className="text-primary-300 font-medium">Next.js</span>,{" "}
            <span className="text-cyan-300 font-medium">React</span>, and{" "}
            <span className="text-primary-300 font-medium">TypeScript</span> with a passion
            for clean architecture and exceptional user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
          >
            {/* Primary Button - View My Work */}
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative w-[220px] h-[58px] flex items-center justify-center rounded-2xl overflow-hidden"
            >
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-cyan-500 to-primary-500 bg-[length:200%_100%] group-hover:animate-[gradientShift_3s_ease_infinite]" />
              {/* Subtle inner glow */}
              <div className="absolute inset-[1px] rounded-2xl bg-gradient-to-r from-primary-500 via-cyan-500 to-primary-500 bg-[length:200%_100%] group-hover:animate-[gradientShift_3s_ease_infinite]" />
              {/* Hover shine sweep */}
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              {/* Bottom glow on hover */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-cyan-500/0 group-hover:bg-cyan-500/40 blur-xl transition-all duration-500" />
              {/* Label */}
              <span className="relative z-10 flex items-center gap-2.5 text-white font-semibold text-[15px] tracking-wide">
                {/* <Code2 size={18} strokeWidth={2.5} /> */}
                View My Work
              </span>
            </motion.a>

            {/* Secondary Button - Let's Connect */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative w-[220px] h-[58px] flex items-center justify-center rounded-2xl"
            >
              {/* Animated gradient border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500 via-cyan-500 to-primary-500 bg-[length:200%_100%] opacity-60 group-hover:opacity-100 group-hover:animate-[gradientShift_3s_ease_infinite] transition-opacity duration-300" />
              {/* Dark inner fill */}
              <div className="absolute inset-[1.5px] rounded-[14px] bg-dark-300 group-hover:bg-dark-200 transition-colors duration-300" />
              {/* Hover shine sweep */}
              <div className="absolute inset-0 rounded-2xl translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              {/* Bottom glow on hover */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-primary-500/0 group-hover:bg-primary-500/30 blur-xl transition-all duration-500" />
              {/* Label */}
              <span className="relative z-10 flex items-center gap-2.5 text-gray-200 group-hover:text-white font-semibold text-[15px] tracking-wide transition-colors duration-300">
                {/* <Terminal size={18} strokeWidth={2.5} /> */}
                Let&apos;s Connect
              </span>
            </motion.a>
          </motion.div>

          {/* Animated Tech Stack */}
          <motion.div variants={itemVariants} className="pt-8 border-t border-white/5">
            {/* <p className="text-xs text-gray-500 mb-6 tracking-widest uppercase">
              Tech Stack
            </p> */}
            <p className="text-primary-400 font-mono mb-6 text-sm tracking-wider">
              TECH STACK
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: 2.6 + index * 0.1 }}
                  whileHover={mounted ? { scale: 1.1, y: -5 } : {}}
                  className="group relative"
                >
                  <div className="px-5 py-3 bg-dark-100/70 border border-white/10 rounded-xl flex items-center gap-2 cursor-pointer transition-all duration-300 hover:border-primary-500/30 hover:bg-dark-100/90">
                    <span className="text-lg">{tech.icon}</span>
                    <span className="text-sm text-gray-200 group-hover:text-primary-300 transition-colors font-medium">
                      {tech.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ delay: 3 }}
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-2 text-gray-500 hover:text-primary-400 transition-colors"
          animate={mounted ? { y: [0, 10, 0] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown size={20} />
        </motion.a>
      </motion.div>
    </section>
  );
}
