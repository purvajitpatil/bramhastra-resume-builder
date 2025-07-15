import React from 'react';
import { Resume } from '@/types/resume';
import { Phone, Mail, MapPin, Globe, Github, Linkedin } from 'lucide-react';

interface CreativeTemplateProps {
  resume: Resume;
}

export function CreativeTemplate({ resume }: CreativeTemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects, certifications } = resume;

  return (
    <div className="font-sans bg-white">
      {/* Creative Header */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 text-white p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full translate-y-24 -translate-x-24"></div>
        
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-2">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-4">
            <div className="space-y-2">
              {personalInfo.email && (
                <div className="flex items-center gap-2">
                  <Mail size={16} />
                  <a href={`mailto:${personalInfo.email}`} className="hover:underline">
                    {personalInfo.email}
                  </a>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-2">
                  <Phone size={16} />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
            </div>
            <div className="space-y-2">
              {(personalInfo.city || personalInfo.state) && (
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>{personalInfo.city}{personalInfo.city && personalInfo.state ? ', ' : ''}{personalInfo.state}</span>
                </div>
              )}
              <div className="flex gap-4">
                {personalInfo.linkedin && (
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline">
                    <Linkedin size={16} />
                    LinkedIn
                  </a>
                )}
                {personalInfo.github && (
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline">
                    <Github size={16} />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Professional Summary */}
        {summary && (
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-2 h-8 bg-gradient-to-b from-purple-600 to-blue-600 rounded"></div>
              <h2 className="text-2xl font-bold text-gray-900">About Me</h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-700 pl-6 border-l-2 border-gray-200">{summary}</p>
          </div>
        )}

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Experience */}
            {experience.length > 0 && (
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-2 h-8 bg-gradient-to-b from-blue-600 to-teal-600 rounded"></div>
                  <h2 className="text-2xl font-bold text-gray-900">Experience</h2>
                </div>
                
                <div className="space-y-6">
                  {experience.map((exp, index) => (
                    <div key={exp.id} className="relative">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{exp.jobTitle}</h3>
                          <p className="text-lg font-medium bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                            {exp.company}
                          </p>
                          {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                        </div>
                        <div className="text-sm bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 px-4 py-2 rounded-full">
                          {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                        </div>
                      </div>
                      
                      {exp.description && (
                        <p className="text-sm text-gray-700 mb-3 leading-relaxed pl-4 border-l-2 border-purple-200">
                          {exp.description}
                        </p>
                      )}
                      
                      {exp.achievements.filter(Boolean).length > 0 && (
                        <ul className="text-sm text-gray-700 space-y-1 pl-4">
                          {exp.achievements.filter(Boolean).map((achievement, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="w-2 h-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full mt-2"></span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      
                      {index < experience.length - 1 && (
                        <div className="mt-6 w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-2 h-8 bg-gradient-to-b from-teal-600 to-purple-600 rounded"></div>
                  <h2 className="text-2xl font-bold text-gray-900">Featured Projects</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {projects.map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                        <div className="text-xs text-gray-600">
                          {project.startDate} - {project.endDate || 'Ongoing'}
                        </div>
                      </div>
                      
                      {project.description && (
                        <p className="text-sm text-gray-700 mb-3">{project.description}</p>
                      )}
                      
                      {project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {project.technologies.map((tech, idx) => (
                            <span key={idx} className="text-xs bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 px-2 py-1 rounded">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex gap-3 text-sm">
                        {project.url && (
                          <a href={project.url} target="_blank" rel="noopener noreferrer" 
                             className="text-purple-600 hover:underline font-medium">
                            Live Demo
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer" 
                             className="text-blue-600 hover:underline font-medium">
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Skills */}
            {skills.length > 0 && (
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-lg">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
                <div className="space-y-4">
                  {Object.entries(
                    skills.reduce((acc, skill) => {
                      if (!acc[skill.category]) acc[skill.category] = [];
                      acc[skill.category].push(skill);
                      return acc;
                    }, {} as Record<string, typeof skills>)
                  ).map(([category, categorySkills]) => (
                    <div key={category}>
                      <h4 className="font-semibold text-gray-900 text-sm mb-2">{category}</h4>
                      <div className="flex flex-wrap gap-1">
                        {categorySkills.map((skill) => (
                          <span key={skill.id} className="text-xs bg-gradient-to-r from-purple-600 to-blue-600 text-white px-2 py-1 rounded">
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {education.length > 0 && (
              <div className="bg-gradient-to-br from-teal-50 to-purple-50 p-6 rounded-lg">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Education</h2>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <h3 className="font-bold text-gray-900 text-sm">{edu.degree}</h3>
                      <p className="text-teal-600 text-sm font-medium">{edu.school}</p>
                      <p className="text-xs text-gray-600">{edu.startDate} - {edu.endDate}</p>
                      {edu.gpa && <p className="text-xs text-gray-600">GPA: {edu.gpa}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {certifications.length > 0 && (
              <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 rounded-lg">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Certifications</h2>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div key={cert.id}>
                      <h3 className="font-bold text-gray-900 text-sm">{cert.name}</h3>
                      <p className="text-blue-600 text-xs">{cert.issuer}</p>
                      <p className="text-xs text-gray-600">{cert.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}