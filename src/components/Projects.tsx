import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Folder } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Crypto Alert & Monitoring System",
      description: "A real-time cryptocurrency monitoring system that tracks price changes and sends alerts. Built with a robust backend to handle high-frequency data updates.",
      tech: ["Node.js", "WebSocket", "Redis", "React"],
      github: "https://github.com",
      live: "#"
    },
    {
      title: "API Generator CLI Tool",
      description: "A developer tool that automates the creation of RESTful APIs. Generates boilerplate code, controllers, and routes based on configuration files.",
      tech: ["TypeScript", "Node.js", "Commander.js"],
      github: "https://github.com",
      live: "#"
    },
    {
      title: "Speech-to-Text Web Application",
      description: "An interactive web application that converts speech to text in real-time using modern browser APIs and cloud services for enhanced accuracy.",
      tech: ["React", "Web Speech API", "Python", "Flask"],
      github: "https://github.com",
      live: "#"
    },
    {
      title: "Customer Management System",
      description: "A comprehensive CRM dashboard for managing customer data, interactions, and analytics. Features role-based access control and data visualization.",
      tech: ["Spring Boot", "MySQL", "React", "Docker"],
      github: "https://github.com",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-900 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all hover:shadow-2xl group"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <Folder size={24} />
                  </div>
                  <div className="flex space-x-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                      <Github size={20} />
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="text-sm text-blue-400 font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
