import React from 'react';
import { Resume } from '@/types/resume';
import { Phone, Mail, MapPin, Globe, Github, Linkedin } from 'lucide-react';

interface ExecutiveTemplateProps {
  resume: Resume;
}

export function ExecutiveTemplate({ resume }: ExecutiveTemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects, certifications } = resume;

  return (
    <div className="font-serif bg-white text-gray-900">
      {/* Executive Header */}
      <div className="text-center mb-10 pb-8 border-b-4 border-gray-800">
        <h1 className="text-5xl font-bold text-gray-900 mb-4 tracking-wide">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-700 mb-4">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <a href={`mailto:${personalInfo.email}`} className="hover:text-gray-900">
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
          {(personalInfo.city || personalInfo.state) && (
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{personalInfo.city}{personalInfo.city && personalInfo.state ? ', ' : ''}{personalInfo.state}</span>
            </div>
          )}
        </div>
        
        <div className="flex justify-center gap-6 text-sm">
          {personalInfo.linkedin && (
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" 
               className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
              <Linkedin size={16} />
              LinkedIn Profile
            </a>
          )}
          {personalInfo.github && (
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" 
               className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
              <Github size={16} />
              GitHub
            </a>
          )}
          {personalInfo.website && (
            <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" 
               className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
              <Globe size={16} />
              Portfolio
            </a>
          )}
        </div>
      </div>

      {/* Executive Summary */}
      {summary && (
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center tracking-wide">
            EXECUTIVE SUMMARY
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-base leading-relaxed text-gray-800 text-justify font-sans italic border-l-4 border-gray-800 pl-6">
              {summary}
            </p>
          </div>
        </div>
      )}

      {/* Professional Experience */}
      {experience.length > 0 && (
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center tracking-wide border-b-2 border-gray-300 pb-2">
            PROFESSIONAL EXPERIENCE
          </h2>
          
          <div className="space-y-8">
            {experience.map((exp) => (
              <div key={exp.id} className="max-w-5xl mx-auto">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{exp.jobTitle}</h3>
                    <p className="text-lg text-gray-700 font-medium">{exp.company}</p>
                    {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-700 bg-gray-100 px-4 py-2 rounded">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </div>
                  </div>
                </div>
                
                {exp.description && (
                  <div className="mb-4">
                    <p className="text-sm leading-relaxed text-gray-800 font-sans">{exp.description}</p>
                  </div>
                )}
                
                {exp.achievements.filter(Boolean).length > 0 && (
                  <div className="pl-6">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Achievements:</h4>
                    <ul className="space-y-2">
                      {exp.achievements.filter(Boolean).map((achievement, idx) => (
                        <li key={idx} className="text-sm text-gray-800 flex items-start gap-3 font-sans">
                          <span className="w-2 h-2 bg-gray-800 rounded-full mt-2 flex-shrink-0"></span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Two Column Layout for Additional Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column */}
        <div className="space-y-8">
          {/* Education */}
          {education.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">
                EDUCATION
              </h2>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                    <p className="text-gray-700 font-medium">{edu.school}</p>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{edu.location}</span>
                      <span>{edu.startDate} - {edu.endDate}</span>
                    </div>
                    {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">
                CERTIFICATIONS
              </h2>
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div key={cert.id}>
                    <h3 className="font-bold text-gray-900">{cert.name}</h3>
                    <p className="text-gray-700">{cert.issuer}</p>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{cert.date}</span>
                      {cert.expiryDate && <span>Expires: {cert.expiryDate}</span>}
                    </div>
                    {cert.credentialId && (
                      <p className="text-xs text-gray-600">Credential ID: {cert.credentialId}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Core Competencies */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">
                CORE COMPETENCIES
              </h2>
              <div className="space-y-4">
                {Object.entries(
                  skills.reduce((acc, skill) => {
                    if (!acc[skill.category]) acc[skill.category] = [];
                    acc[skill.category].push(skill);
                    return acc;
                  }, {} as Record<string, typeof skills>)
                ).map(([category, categorySkills]) => (
                  <div key={category}>
                    <h4 className="font-semibold text-gray-900 mb-2">{category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {categorySkills.map((skill) => (
                        <span key={skill.id} className="text-sm bg-gray-100 text-gray-800 px-3 py-1 rounded">
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notable Projects */}
          {projects.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">
                NOTABLE PROJECTS
              </h2>
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-900">{project.name}</h3>
                      <span className="text-xs text-gray-600">
                        {project.startDate} - {project.endDate || 'Ongoing'}
                      </span>
                    </div>
                    {project.description && (
                      <p className="text-sm text-gray-700 mb-2 font-sans">{project.description}</p>
                    )}
                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {project.technologies.map((tech, idx) => (
                          <span key={idx} className="text-xs bg-gray-800 text-white px-2 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-4 text-sm">
                      {project.url && (
                        <a href={project.url} target="_blank" rel="noopener noreferrer" 
                           className="text-gray-700 hover:text-gray-900 underline">
                          View Project
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" 
                           className="text-gray-700 hover:text-gray-900 underline">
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
      </div>
    </div>
  );
}