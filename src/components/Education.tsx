import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import { profileData } from '../data/profileData';

const Education: React.FC = () => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
  };

  return (
    <section id="education" className="section-padding bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full"></div>
          <p className="text-lg text-slate-600 dark:text-slate-300 mt-6 max-w-2xl mx-auto">
            My academic journey and continuous learning path in technology and software development
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {profileData.education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline line */}
              {index < profileData.education.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-32 bg-gradient-to-b from-blue-500 to-indigo-600 hidden md:block"></div>
              )}
              
              {/* Timeline dot */}
              <div className="absolute left-6 top-8 w-4 h-4 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full border-4 border-white dark:border-slate-900 shadow-lg hidden md:block"></div>
              
              <div className="md:ml-16 bg-slate-50 dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="p-8">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                    <div className="mb-4 lg:mb-0 flex-1">
                      <div className="flex items-center mb-3">
                        <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-3" />
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                          {edu.degree}
                        </h3>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center text-lg font-semibold text-blue-600 dark:text-blue-400">
                          <BookOpen className="w-5 h-5 mr-2" />
                          <span>{edu.field}</span>
                        </div>
                        
                        <div className="flex items-center text-slate-700 dark:text-slate-300">
                          <Award className="w-5 h-5 mr-2" />
                          <span className="font-medium">{edu.institution}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right lg:ml-6">
                      <div className="flex items-center text-slate-600 dark:text-slate-300 mb-2 lg:justify-end">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>
                          {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                        </span>
                      </div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">
                        {new Date(edu.endDate).getFullYear() - new Date(edu.startDate).getFullYear()} years
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  {edu.description && (
                    <div className="mb-6">
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  )}

                  {/* Achievements or Highlights */}
                  <div className="bg-white dark:bg-slate-700 rounded-lg p-4 border-l-4 border-blue-500">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                      Key Highlights
                    </h4>
                    <ul className="text-slate-600 dark:text-slate-300 text-sm space-y-1">
                      <li>• Strong foundation in computer science fundamentals</li>
                      <li>• Focus on software engineering and development practices</li>
                      <li>• Exposure to modern programming languages and frameworks</li>
                      <li>• Collaborative projects and team-based learning</li>
                    </ul>
                  </div>
                </div>

                {/* Decorative gradient border */}
                <div className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Continuous Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 rounded-xl p-8 max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Continuous Learning
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Beyond formal education, I'm committed to staying current with the latest technologies and industry trends
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                viewport={{ once: true }}
                className="text-center p-4 bg-white dark:bg-slate-800 rounded-lg shadow-md"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Online Courses</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Regular participation in online learning platforms and certification programs
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                viewport={{ once: true }}
                className="text-center p-4 bg-white dark:bg-slate-800 rounded-lg shadow-md"
              >
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Certifications</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Pursuing relevant industry certifications to validate skills and knowledge
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
                viewport={{ once: true }}
                className="text-center p-4 bg-white dark:bg-slate-800 rounded-lg shadow-md"
              >
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                  <GraduationCap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Tech Communities</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Active participation in developer communities and tech meetups
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
