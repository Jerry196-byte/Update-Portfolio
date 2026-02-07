"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Github, ArrowUpRight, Sparkles } from "lucide-react";

const projects = [
  {
    title: "Brainwave",
    role: "Front-End Developer",
    description:
      "A modern AI chatbot landing page showcasing the possibilities of AI chatting. Built with stunning animations, parallax effects, and a futuristic design featuring an interactive robot mascot.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    features: ["AI Integration", "Modern UI", "Parallax Effects", "Responsive"],
    gradient: "from-purple-500 to-violet-600",
    image: "/projects/brainwave.png",
    category: "Landing Page",
  },
  {
    title: "CARZILLA",
    role: "Full Stack Developer",
    description:
      "A luxury car investment platform where investors purchase vehicle shares and earn ROI upon sale. UAE-based fintech startup with real-time portfolio tracking and investment analytics.",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Stripe"],
    features: ["Investment Platform", "Share Trading", "ROI Analytics", "Secure Payments"],
    gradient: "from-orange-500 to-red-600",
    image: "/projects/carzilla.png",
    category: "Fintech",
  },
  {
    title: "Thryvly",
    role: "Full Stack Developer",
    description:
      "A personal wellness companion app featuring mood check-ins, AI-powered rituals, guided journaling, habit tracking, and audio library for meditation and relaxation.",
    technologies: ["Next.js", "React", "Tailwind CSS", "AI Integration", "PostgreSQL"],
    features: ["Mood Tracking", "AI Rituals", "Habit Building", "Audio Library"],
    gradient: "from-cyan-500 to-blue-600",
    image: "/projects/thryvly.png",
    category: "Health & Wellness",
  },
  {
    title: "Royal World Shipping",
    role: "Full Stack Developer",
    description:
      "An automotive auction and dealership platform with ERP system integration, land transportation tracking, and multi-platform auction support including eBay and ADESA.",
    technologies: ["Next.js", "React", "Node.js", "ERP Integration", "APIs"],
    features: ["Auction System", "ERP Integration", "Transportation", "Multi-platform"],
    gradient: "from-gray-600 to-gray-800",
    image: "/projects/royalworld.png",
    category: "E-commerce",
  },
  {
    title: "Developer Portfolio",
    role: "Front-End Developer",
    description:
      "A sleek developer portfolio showcasing dynamic web magic with Next.js. Features smooth animations, grid backgrounds, and a modern dark theme design.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: ["Modern Design", "Animations", "Responsive", "Dark Theme"],
    gradient: "from-indigo-500 to-purple-600",
    image: "/projects/portfolio.png",
    category: "Portfolio",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <motion.div
        className="relative glass-card overflow-hidden h-full"
        whileHover={{ y: -10 }}
        transition={{ duration: 0.3 }}
      >
        {/* Animated Border */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
          style={{
            maskImage: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "xor",
            WebkitMaskComposite: "xor",
            padding: "1px",
            borderRadius: "1rem",
          }}
        />

        {/* Project Image */}
        <div className="relative h-48 md:h-56 overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
          />
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-dark-300 via-dark-300/50 to-transparent opacity-60`} />
          
          {/* Category Badge */}
          <motion.div
            className={`absolute top-4 left-4 px-3 py-1 bg-gradient-to-r ${project.gradient} rounded-full text-xs text-white font-medium shadow-lg`}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ delay: index * 0.1 + 0.3 }}
          >
            {project.category}
          </motion.div>

          {/* Hover Overlay with View Button */}
          <motion.div
            className="absolute inset-0 bg-dark-300/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <motion.button
              className={`px-6 py-3 bg-gradient-to-r ${project.gradient} rounded-xl text-white font-medium flex items-center gap-2 shadow-lg`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Project
              <ArrowUpRight size={18} />
            </motion.button>
          </motion.div>
        </div>

        <div className="p-6">
          {/* Project Header */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-400 group-hover:to-cyan-400 transition-all duration-300">
                {project.title}
              </h3>
              <p className={`text-sm bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent font-medium`}>
                {project.role}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-400 text-sm mb-4 line-clamp-3 leading-relaxed">
            {project.description}
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.features.map((feature, featureIndex) => (
              <motion.span
                key={featureIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.1 + featureIndex * 0.05 + 0.3 }}
                className="text-xs text-gray-500 bg-dark-200/80 px-2.5 py-1 rounded-md border border-white/5"
              >
                {feature}
              </motion.span>
            ))}
          </div>

          {/* Technologies */}
          <div className="pt-4 border-t border-white/5">
            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map((tech, techIndex) => (
                <motion.span
                  key={techIndex}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className={`text-xs font-medium px-2.5 py-1 rounded-md bg-gradient-to-r ${project.gradient} bg-opacity-10 border border-white/10`}
                  style={{
                    background: `linear-gradient(135deg, rgba(14, 165, 233, 0.15), rgba(6, 182, 212, 0.1))`,
                  }}
                >
                  <span className="text-primary-400">{tech}</span>
                </motion.span>
              ))}
              {project.technologies.length > 4 && (
                <span className="text-xs text-gray-500 px-2 py-1">
                  +{project.technologies.length - 4}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <motion.div
          className={`absolute -inset-2 bg-gradient-to-r ${project.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10`}
        />
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <motion.div
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-3xl"
        animate={{ scale: [1, 1.1, 1], x: [0, 50, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl"
        animate={{ scale: [1.1, 1, 1.1], x: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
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
              FEATURED WORK
            </span>
            <Sparkles className="text-primary-400" size={20} />
          </motion.div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Recent{" "}
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            A selection of projects that showcase my expertise in building
            modern, scalable web applications with stunning user interfaces.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* View More CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.a
            href="https://github.com/tribusnojpavel-rgb"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-dark-100/50 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-primary-500/50 transition-all duration-300 group relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Hover background effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-cyan-500/10"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <Github size={22} className="relative z-10" />
            <span className="relative z-10 font-medium">View More on GitHub</span>
            <ExternalLink
              size={18}
              className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
