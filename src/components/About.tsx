import React from 'react';
import { motion } from 'framer-motion';
import { Code, Coffee, Lightbulb, Users, Target, Heart } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Clean Code",
      description: "I believe in writing maintainable, scalable, and well-documented code that stands the test of time."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation",
      description: "Always exploring new technologies and methodologies to solve problems more efficiently."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaboration",
      description: "Strong believer in teamwork and knowledge sharing to achieve common goals."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Results-Driven",
      description: "Focused on delivering high-quality solutions that meet business objectives and user needs."
    }
  ];

  const interests = [
    "Full-Stack Development",
    "Healthcare Technology",
    "Open Source Contributions",
    "Continuous Learning",
    "Problem Solving",
    "Team Leadership"
  ];

  return (
    <section id="about" className="section-padding bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Personal Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 dark:text-white mb-6">
                Passionate Software Engineer
              </h3>
              
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                I'm a dedicated software engineer with a passion for creating innovative solutions 
                that make a real difference. Currently working at MatrixCare, I specialize in 
                developing healthcare software that improves patient care and operational efficiency.
              </p>
              
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                My journey in technology began with a curiosity about how things work and evolved 
                into a career focused on building scalable, user-friendly applications. I thrive 
                in collaborative environments where I can contribute to meaningful projects while 
                continuously learning and growing.
              </p>

              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community. I believe 
                in the power of technology to solve complex problems and improve lives.
              </p>

              <div className="flex items-center space-x-4 pt-4">
                <Coffee className="w-6 h-6 text-amber-500" />
                <span className="text-slate-600 dark:text-slate-300">
                  Fueled by coffee and curiosity
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Values & Interests */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Core Values */}
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">
                Core Values
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-300"
                  >
                    <div className="text-blue-600 dark:text-blue-400 mb-2">
                      {value.icon}
                    </div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                      {value.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {value.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">
                Interests & Focus Areas
              </h3>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest, index) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full text-sm font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Fun Fact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              viewport={{ once: true }}
              className="p-6 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 border border-blue-100 dark:border-slate-600"
            >
              <div className="flex items-start space-x-3">
                <Heart className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                    Fun Fact
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300">
                    I'm passionate about using technology to improve healthcare outcomes. 
                    Every line of code I write has the potential to positively impact someone's life.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
