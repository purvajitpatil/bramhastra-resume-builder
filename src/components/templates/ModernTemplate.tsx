import React from 'react';
import { Resume } from '@/types/resume';
import { Phone, Mail, MapPin, Globe, Github, Linkedin, Calendar } from 'lucide-react';

interface ModernTemplateProps {
  resume: Resume;
}

export function ModernTemplate({ resume }: ModernTemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects, certifications } = resume;

  return (
    <div className="p-8 font-sans bg-gradient-to-br from-white to-gray-50">
      {/* Header with Modern Accent */}
      <div className="relative mb-8">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-purple-600"></div>
        <div className="pt-6 pb-6">
          <h1 className="text-4xl font-light text-gray-900 mb-2">
            {personalInfo.firstName} <span className="font-bold">{personalInfo.lastName}</span>
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mt-4">
            <div className="space-y-2">
              {personalInfo.email && (
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-blue-600" />
                  <a href={`mailto:${personalInfo.email}`} className="hover:text-blue-600">
                    {personalInfo.email}
                  </a>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-blue-600" />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
            </div>
            <div className="space-y-2">
              {(personalInfo.city || personalInfo.state) && (
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-blue-600" />
                  <span>{personalInfo.city}{personalInfo.city && personalInfo.state ? ', ' : ''}{personalInfo.state}</span>
                </div>
              )}
              <div className="flex gap-4">
                {personalInfo.linkedin && (
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline">
                    <Linkedin size={16} />
                    LinkedIn
                  </a>
                )}
                {personalInfo.github && (
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline">
                    <Github size={16} />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Professional Summary */}
          {summary && (
            <div>
              <h2 className="text-2xl font-light text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                Executive Summary
              </h2>
              <p className="text-sm leading-relaxed text-gray-700 bg-gray-50 p-4 rounded-lg">{summary}</p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div>
              <h2 className="text-2xl font-light text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                Professional Experience
              </h2>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div key={exp.id} className="relative pl-6">
                    <div className="absolute left-0 top-2 w-3 h-3 bg-blue-600 rounded-full"></div>
                    <div className="absolute left-1.5 top-5 w-px h-full bg-gray-300"></div>
                    
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{exp.jobTitle}</h3>
                        <p className="text-blue-600 font-medium">{exp.company}</p>
                        {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                      </div>
                      <div className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </div>
                    </div>
                    
                    {exp.description && (
                      <p className="text-sm text-gray-700 mb-3 leading-relaxed">{exp.description}</p>
                    )}
                    
                    {exp.achievements.filter(Boolean).length > 0 && (
                      <ul className="text-sm text-gray-700 space-y-1">
                        {exp.achievements.filter(Boolean).map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-blue-600 mt-1">▸</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div>
              <h2 className="text-2xl font-light text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                Key Projects
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {projects.map((project) => (
                  <div key={project.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                      <div className="text-sm text-gray-600">
                        {project.startDate} - {project.endDate || 'Ongoing'}
                      </div>
                    </div>
                    {project.description && (
                      <p className="text-sm text-gray-700 mb-3">{project.description}</p>
                    )}
                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {project.technologies.map((tech, idx) => (
                          <span key={idx} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-4 text-sm">
                      {project.url && (
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          View Project
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          Source Code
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
          {/* Education */}
          {education.length > 0 && (
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Education</h2>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-semibold text-gray-900 text-sm">{edu.degree}</h3>
                    <p className="text-blue-600 text-sm font-medium">{edu.school}</p>
                    <p className="text-xs text-gray-600">{edu.startDate} - {edu.endDate}</p>
                    {edu.gpa && <p className="text-xs text-gray-600">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Core Competencies</h2>
              <div className="space-y-4">
                {Object.entries(
                  skills.reduce((acc, skill) => {
                    if (!acc[skill.category]) acc[skill.category] = [];
                    acc[skill.category].push(skill);
                    return acc;
                  }, {} as Record<string, typeof skills>)
                ).map(([category, categorySkills]) => (
                  <div key={category}>
                    <h4 className="font-medium text-gray-900 text-sm mb-2">{category}</h4>
                    <div className="flex flex-wrap gap-1">
                      {categorySkills.map((skill) => (
                        <span key={skill.id} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Certifications</h2>
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div key={cert.id}>
                    <h3 className="font-semibold text-gray-900 text-sm">{cert.name}</h3>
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
  );
}