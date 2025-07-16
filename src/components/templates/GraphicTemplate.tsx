import React from 'react';
import { Resume } from '@/types/resume';

interface GraphicTemplateProps {
  resume: Resume;
}

export function GraphicTemplate({ resume }: GraphicTemplateProps) {
  return (
    <div className="bg-white text-gray-900 min-h-[297mm] w-[210mm] mx-auto shadow-lg relative overflow-hidden">
      {/* Background Geometric Shape */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full transform translate-x-32 -translate-y-32 opacity-10"></div>
      
      <div className="relative p-8">
        {/* Header with Creative Layout */}
        <header className="mb-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                {resume.personalInfo.firstName}
              </h1>
              <h1 className="text-5xl font-bold text-gray-800 mb-4">
                {resume.personalInfo.lastName}
              </h1>
              {resume.summary && (
                <div className="bg-gray-100 p-4 rounded-lg border-l-4 border-purple-500 max-w-2xl">
                  <p className="text-gray-700 leading-relaxed italic">
                    "{resume.summary}"
                  </p>
                </div>
              )}
            </div>
            
            {/* Contact Info Card */}
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 rounded-lg shadow-lg ml-8">
              <h3 className="font-bold mb-3 text-center">CONTACT</h3>
              <div className="space-y-2 text-sm">
                <p className="break-words">{resume.personalInfo.email}</p>
                <p>{resume.personalInfo.phone}</p>
                <p>{resume.personalInfo.city}, {resume.personalInfo.state}</p>
                {resume.personalInfo.website && (
                  <p className="break-words">{resume.personalInfo.website}</p>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="col-span-2 space-y-8">
            {/* Experience */}
            {resume.experience.length > 0 && (
              <section>
                <div className="flex items-center mb-6">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3"></div>
                  <h2 className="text-2xl font-bold text-gray-800">EXPERIENCE</h2>
                  <div className="flex-1 h-px bg-gradient-to-r from-purple-300 to-transparent ml-4"></div>
                </div>
                
                <div className="space-y-6">
                  {resume.experience.map((exp, index) => (
                    <div key={index} className="relative">
                      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-800">{exp.jobTitle}</h3>
                            <p className="text-purple-600 font-medium text-lg">{exp.company}</p>
                          </div>
                          <div className="text-right">
                            <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                              {exp.startDate} - {exp.endDate}
                            </div>
                            <p className="text-gray-500 text-sm mt-1">{exp.location}</p>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 mb-3">{exp.description}</p>
                        
                        <div className="space-y-2">
                          {exp.achievements.map((achievement, achIndex) => (
                            <div key={achIndex} className="flex items-start">
                              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <p className="text-gray-600">{achievement}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {resume.projects.length > 0 && (
              <section>
                <div className="flex items-center mb-6">
                  <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mr-3"></div>
                  <h2 className="text-2xl font-bold text-gray-800">PROJECTS</h2>
                  <div className="flex-1 h-px bg-gradient-to-r from-pink-300 to-transparent ml-4"></div>
                </div>
                
                <div className="grid gap-4">
                  {resume.projects.map((project, index) => (
                    <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                      <h3 className="font-semibold text-gray-800 mb-2">{project.name}</h3>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span key={techIndex} className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <p className="text-gray-700 text-sm">{project.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Skills */}
            {resume.skills.length > 0 && (
              <section>
                <div className="flex items-center mb-4">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></div>
                  <h2 className="text-xl font-bold text-gray-800">SKILLS</h2>
                </div>
                
                <div className="space-y-3">
                  {resume.skills.map((skill, index) => (
                    <div key={index} className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-gray-800 text-sm">{skill.name}</span>
                        <span className="text-xs text-gray-500">{skill.level}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full h-2"
                          style={{ 
                            width: skill.level === 'Expert' ? '100%' : 
                                   skill.level === 'Advanced' ? '80%' :
                                   skill.level === 'Intermediate' ? '60%' : '40%'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {resume.education.length > 0 && (
              <section>
                <div className="flex items-center mb-4">
                  <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mr-2"></div>
                  <h2 className="text-xl font-bold text-gray-800">EDUCATION</h2>
                </div>
                
                <div className="space-y-4">
                  {resume.education.map((edu, index) => (
                    <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                      <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                      <p className="text-purple-600 font-medium">{edu.school}</p>
                      <div className="flex justify-between items-center mt-2">
                        <p className="text-gray-600 text-sm">{edu.location}</p>
                        <p className="text-gray-500 text-sm">{edu.startDate} - {edu.endDate}</p>
                      </div>
                      {edu.gpa && (
                        <p className="text-gray-600 text-sm mt-1">GPA: {edu.gpa}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications */}
            {resume.certifications.length > 0 && (
              <section>
                <div className="flex items-center mb-4">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></div>
                  <h2 className="text-xl font-bold text-gray-800">CERTIFICATIONS</h2>
                </div>
                
                <div className="space-y-3">
                  {resume.certifications.map((cert, index) => (
                    <div key={index} className="bg-white border border-purple-200 p-3 rounded-lg">
                      <h3 className="font-medium text-gray-800 text-sm">{cert.name}</h3>
                      <p className="text-purple-600 text-xs">{cert.issuer}</p>
                      <p className="text-gray-500 text-xs">{cert.date}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}