import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      type: "work",
      title: "Software Engineer",
      company: "Tech Company",
      period: "2023 - Present",
      description: "Developing scalable backend services and microservices. Collaborating with cross-functional teams to deliver high-quality software solutions. Implementing RESTful APIs and optimizing database performance."
    },
    {
      type: "work",
      title: "Junior Software Developer",
      company: "StartUp Inc.",
      period: "2021 - 2023",
      description: "Worked on full-stack web applications using React and Node.js. Assisted in deploying applications to cloud infrastructure and setting up CI/CD pipelines."
    },
    {
      type: "education",
      title: "Bachelor of Science in Computer Science",
      company: "University of Technology",
      period: "2017 - 2021",
      description: "Focused on Algorithms, Data Structures, and Software Engineering principles. Completed capstone project on Distributed Systems."
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience & Education</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 pb-12 last:pb-0 border-l-2 border-gray-700"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-gray-900" />
              
              <div className="mb-2 flex items-center text-sm text-blue-400">
                <Calendar size={16} className="mr-2" />
                {exp.period}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-1 flex items-center">
                {exp.type === 'work' ? <Briefcase size={20} className="mr-2 text-gray-400" /> : <GraduationCap size={20} className="mr-2 text-gray-400" />}
                {exp.title}
              </h3>
              
              <div className="text-lg text-gray-400 mb-4">{exp.company}</div>
              
              <p className="text-gray-400 leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
