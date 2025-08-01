import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ExternalLink, Building } from 'lucide-react';
import { profileData } from '../data/profileData';

const Experience: React.FC = () => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
  };

  const calculateDuration = (startDate: string, endDate: string | null) => {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    
    const months = (end.getFullYear() - start.getFullYear()) * 12 + 
                   (end.getMonth() - start.getMonth());
    
    if (months < 12) {
      return `${months} month${months !== 1 ? 's' : ''}`;
    } else {
      const years = Math.floor(months / 12);
      const remainingMonths = months % 12;
      
      let duration = `${years} year${years !== 1 ? 's' : ''}`;
      if (remainingMonths > 0) {
        duration += ` ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
      }
      return duration;
    }
  };

  return (
    <section id="experience" className="section-padding bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full"></div>
          <p className="text-lg text-slate-600 dark:text-slate-300 mt-6 max-w-2xl mx-auto">
            My journey in software development, building solutions that make a difference
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {profileData.experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline line */}
              {index < profileData.experience.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-32 bg-gradient-to-b from-blue-500 to-indigo-600 hidden md:block"></div>
              )}

              {/* Timeline dot */}
              <div className="absolute left-6 top-8 w-4 h-4 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full border-4 border-white dark:border-slate-800 shadow-lg hidden md:block"></div>

              <div className="md:ml-16 bg-white dark:bg-slate-900 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="p-8">
                  {/* Company Header */}
                  <div className="mb-8">
                    <div className="flex items-center text-blue-600 dark:text-blue-400 mb-2">
                      <Building className="w-6 h-6 mr-3" />
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{exp.company}</h3>
                    </div>
                    <div className="flex items-center text-slate-600 dark:text-slate-300">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Roles */}
                  <div className="space-y-6 mb-8">
                    {exp.roles.map((role, roleIndex) => (
                      <motion.div
                        key={roleIndex}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 + roleIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="border-l-4 border-blue-200 dark:border-blue-800 pl-6 py-2"
                      >
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                          <div className="mb-3 lg:mb-0">
                            <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-1">
                              {role.title}
                            </h4>
                            <div className="flex flex-wrap gap-2 text-sm">
                              <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full font-medium">
                                {role.type}
                              </span>
                              <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full font-medium">
                                {role.workMode}
                              </span>
                            </div>
                          </div>

                          <div className="text-left lg:text-right">
                            <div className="flex items-center text-slate-600 dark:text-slate-300 mb-1">
                              <Calendar className="w-4 h-4 mr-2" />
                              <span className="text-sm">
                                {formatDate(role.startDate)} - {role.endDate ? formatDate(role.endDate) : 'Present'}
                              </span>
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              {calculateDuration(role.startDate, role.endDate)}
                            </div>
                          </div>
                        </div>

                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                          {role.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 uppercase tracking-wide">
                      Key Technologies & Skills
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.5 + skillIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors duration-200"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Decorative gradient border */}
                <div className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* LinkedIn CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Want to know more?
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Check out my complete professional history and recommendations on LinkedIn
            </p>
            <motion.a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center btn btn-primary text-lg px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLink className="mr-2" size={20} />
              View Full LinkedIn Profile
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
