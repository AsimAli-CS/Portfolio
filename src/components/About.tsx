import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Server, Globe } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-semibold mb-6">
              Passionate Software Engineer dedicated to crafting clean, efficient code.
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              I am a Software Engineer with a strong foundation in Computer Science and a passion for solving complex problems. 
              My journey in tech is driven by a curiosity to understand how things work and a desire to build solutions that make a difference.
            </p>
            <p className="text-gray-400 leading-relaxed mb-6">
              I specialize in backend development, designing robust APIs, and managing databases. 
              I love working with modern frameworks and tools to build scalable and reliable applications.
              Whether it's optimizing a query or designing a microservices architecture, I enjoy every aspect of the engineering process.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="p-6 bg-gray-900 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors">
              <Server className="text-blue-500 mb-4" size={32} />
              <h4 className="font-semibold mb-2">Backend Dev</h4>
              <p className="text-sm text-gray-400">Building robust server-side logic and APIs</p>
            </div>
            <div className="p-6 bg-gray-900 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors">
              <Database className="text-blue-500 mb-4" size={32} />
              <h4 className="font-semibold mb-2">Database Design</h4>
              <p className="text-sm text-gray-400">Efficient data modeling and management</p>
            </div>
            <div className="p-6 bg-gray-900 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors">
              <Code className="text-blue-500 mb-4" size={32} />
              <h4 className="font-semibold mb-2">Clean Code</h4>
              <p className="text-sm text-gray-400">Writing maintainable and scalable code</p>
            </div>
            <div className="p-6 bg-gray-900 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors">
              <Globe className="text-blue-500 mb-4" size={32} />
              <h4 className="font-semibold mb-2">Web Tech</h4>
              <p className="text-sm text-gray-400">Modern web frameworks and tools</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
