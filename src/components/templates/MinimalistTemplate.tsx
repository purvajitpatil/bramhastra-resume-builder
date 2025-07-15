import React from 'react';
import { Resume } from '@/types/resume';
import { Phone, Mail, MapPin, Globe, Github, Linkedin } from 'lucide-react';

interface MinimalistTemplateProps {
  resume: Resume;
}

export function MinimalistTemplate({ resume }: MinimalistTemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects, certifications } = resume;

  return (
    <div className="font-sans bg-white text-gray-900 leading-relaxed">
      {/* Minimalist Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-light text-gray-900 mb-4">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-600 max-w-2xl">
          <div className="space-y-2">
            {personalInfo.email && (
              <div className="flex items-center gap-3">
                <Mail size={14} />
                <a href={`mailto:${personalInfo.email}`} className="hover:text-gray-900">
                  {personalInfo.email}
                </a>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-3">
                <Phone size={14} />
                <span>{personalInfo.phone}</span>
              </div>
            )}
          </div>
          <div className="space-y-2">
            {(personalInfo.city || personalInfo.state) && (
              <div className="flex items-center gap-3">
                <MapPin size={14} />
                <span>{personalInfo.city}{personalInfo.city && personalInfo.state ? ', ' : ''}{personalInfo.state}</span>
              </div>
            )}
            <div className="flex gap-4">
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" 
                   className="flex items-center gap-1 hover:text-gray-900">
                  <Linkedin size={14} />
                  LinkedIn
                </a>
              )}
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" 
                   className="flex items-center gap-1 hover:text-gray-900">
                  <Github size={14} />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      {summary && (
        <div className="mb-12">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Summary</h2>
          <p className="text-sm leading-relaxed text-gray-700 max-w-4xl">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-12">
          <h2 className="text-lg font-medium text-gray-900 mb-6">Experience</h2>
          <div className="space-y-8">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                  <div>
                    <h3 className="text-base font-medium text-gray-900">{exp.jobTitle}</h3>
                    <p className="text-sm text-gray-600">{exp.company}</p>
                    {exp.location && <p className="text-sm text-gray-500">{exp.location}</p>}
                  </div>
                  <div className="text-sm text-gray-500 md:text-right mt-1 md:mt-0">
                    {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                  </div>
                </div>
                
                {exp.description && (
                  <p className="text-sm text-gray-700 mb-3 leading-relaxed">{exp.description}</p>
                )}
                
                {exp.achievements.filter(Boolean).length > 0 && (
                  <ul className="text-sm text-gray-700 space-y-1">
                    {exp.achievements.filter(Boolean).map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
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

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column */}
        <div className="space-y-10">
          {/* Education */}
          {education.length > 0 && (
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Education</h2>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="text-sm font-medium text-gray-900">{edu.degree}</h3>
                    <p className="text-sm text-gray-600">{edu.school}</p>
                    <div className="flex justify-between text-sm text-gray-500 mt-1">
                      <span>{edu.location}</span>
                      <span>{edu.startDate} — {edu.endDate}</span>
                    </div>
                    {edu.gpa && <p className="text-sm text-gray-500">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Skills</h2>
              <div className="space-y-3">
                {Object.entries(
                  skills.reduce((acc, skill) => {
                    if (!acc[skill.category]) acc[skill.category] = [];
                    acc[skill.category].push(skill);
                    return acc;
                  }, {} as Record<string, typeof skills>)
                ).map(([category, categorySkills]) => (
                  <div key={category}>
                    <h4 className="text-sm font-medium text-gray-900 mb-1">{category}</h4>
                    <p className="text-sm text-gray-600">
                      {categorySkills.map(skill => skill.name).join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-10">
          {/* Projects */}
          {projects.length > 0 && (
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Projects</h2>
              <div className="space-y-6">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-sm font-medium text-gray-900">{project.name}</h3>
                      <span className="text-sm text-gray-500">
                        {project.startDate} — {project.endDate || 'Ongoing'}
                      </span>
                    </div>
                    
                    {project.description && (
                      <p className="text-sm text-gray-700 mb-2">{project.description}</p>
                    )}
                    
                    {project.technologies.length > 0 && (
                      <p className="text-sm text-gray-600 mb-2">
                        {project.technologies.join(', ')}
                      </p>
                    )}
                    
                    <div className="flex gap-4 text-sm">
                      {project.url && (
                        <a href={project.url} target="_blank" rel="noopener noreferrer" 
                           className="text-gray-600 hover:text-gray-900 underline">
                          Live Demo
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" 
                           className="text-gray-600 hover:text-gray-900 underline">
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Certifications</h2>
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div key={cert.id}>
                    <h3 className="text-sm font-medium text-gray-900">{cert.name}</h3>
                    <p className="text-sm text-gray-600">{cert.issuer}</p>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>{cert.date}</span>
                      {cert.expiryDate && <span>Expires: {cert.expiryDate}</span>}
                    </div>
                    {cert.credentialId && (
                      <p className="text-xs text-gray-500">ID: {cert.credentialId}</p>
                    )}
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