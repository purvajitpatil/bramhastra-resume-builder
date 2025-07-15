import React from 'react';
import { Resume } from '@/types/resume';
import { Phone, Mail, MapPin, Globe, Github, Linkedin } from 'lucide-react';

interface TechnicalTemplateProps {
  resume: Resume;
}

export function TechnicalTemplate({ resume }: TechnicalTemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects, certifications } = resume;

  const getSkillLevel = (level: string) => {
    switch (level) {
      case 'Expert': return 100;
      case 'Advanced': return 85;
      case 'Intermediate': return 70;
      case 'Beginner': return 40;
      default: return 50;
    }
  };

  return (
    <div className="font-mono bg-gray-50 text-gray-900">
      {/* Technical Header */}
      <div className="bg-gray-900 text-green-400 p-6 font-mono">
        <div className="border border-green-400 p-4">
          <div className="text-xs mb-2 text-green-300">// DEVELOPER PROFILE</div>
          <h1 className="text-2xl font-bold mb-4">
            {personalInfo.firstName}.{personalInfo.lastName}()
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <div className="text-green-300">// Contact Information</div>
              {personalInfo.email && (
                <div>email: <span className="text-yellow-400">"{personalInfo.email}"</span></div>
              )}
              {personalInfo.phone && (
                <div>phone: <span className="text-yellow-400">"{personalInfo.phone}"</span></div>
              )}
              {(personalInfo.city || personalInfo.state) && (
                <div>location: <span className="text-yellow-400">
                  "{personalInfo.city}{personalInfo.city && personalInfo.state ? ', ' : ''}{personalInfo.state}"
                </span></div>
              )}
            </div>
            <div className="space-y-1">
              <div className="text-green-300">// Online Presence</div>
              {personalInfo.linkedin && (
                <div>linkedin: <a href={personalInfo.linkedin} className="text-blue-400 underline">"{personalInfo.linkedin}"</a></div>
              )}
              {personalInfo.github && (
                <div>github: <a href={personalInfo.github} className="text-blue-400 underline">"{personalInfo.github}"</a></div>
              )}
              {personalInfo.website && (
                <div>website: <a href={personalInfo.website} className="text-blue-400 underline">"{personalInfo.website}"</a></div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Summary */}
        {summary && (
          <div className="mb-8 bg-white p-6 rounded border border-gray-300">
            <div className="text-gray-600 text-sm mb-2">/* TECHNICAL SUMMARY */</div>
            <div className="bg-gray-100 p-4 border-l-4 border-blue-500 font-sans">
              <p className="text-sm leading-relaxed">{summary}</p>
            </div>
          </div>
        )}

        {/* Skills Matrix */}
        {skills.length > 0 && (
          <div className="mb-8 bg-white p-6 rounded border border-gray-300">
            <div className="text-gray-600 text-sm mb-4">/* TECHNICAL SKILLS MATRIX */</div>
            <div className="space-y-4">
              {Object.entries(
                skills.reduce((acc, skill) => {
                  if (!acc[skill.category]) acc[skill.category] = [];
                  acc[skill.category].push(skill);
                  return acc;
                }, {} as Record<string, typeof skills>)
              ).map(([category, categorySkills]) => (
                <div key={category}>
                  <h4 className="font-bold text-gray-900 mb-2">{category.toUpperCase()}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {categorySkills.map((skill) => (
                      <div key={skill.id} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                        <span className="text-sm">{skill.name}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-gray-200 rounded">
                            <div 
                              className="h-full bg-blue-500 rounded"
                              style={{ width: `${getSkillLevel(skill.level)}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-600 w-16">{skill.level}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="mb-8 bg-white p-6 rounded border border-gray-300">
            <div className="text-gray-600 text-sm mb-4">/* PROFESSIONAL EXPERIENCE */</div>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={exp.id} className="border-l-4 border-green-500 pl-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold">{exp.jobTitle}</h3>
                      <p className="text-blue-600 font-medium">{exp.company}</p>
                      {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                    </div>
                    <div className="bg-gray-900 text-green-400 px-3 py-1 rounded text-xs font-mono">
                      {exp.startDate} → {exp.current ? 'CURRENT' : exp.endDate}
                    </div>
                  </div>
                  
                  {exp.description && (
                    <div className="bg-gray-50 p-3 rounded mb-3 text-sm">
                      <div className="text-gray-600 mb-1">// Role Description</div>
                      <p>{exp.description}</p>
                    </div>
                  )}
                  
                  {exp.achievements.filter(Boolean).length > 0 && (
                    <div>
                      <div className="text-gray-600 text-sm mb-2">// Key Achievements</div>
                      <ul className="space-y-1">
                        {exp.achievements.filter(Boolean).map((achievement, idx) => (
                          <li key={idx} className="text-sm flex items-start gap-2">
                            <span className="text-green-500 font-mono">&gt;</span>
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

        {/* Projects */}
        {projects.length > 0 && (
          <div className="mb-8 bg-white p-6 rounded border border-gray-300">
            <div className="text-gray-600 text-sm mb-4">/* NOTABLE PROJECTS */</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((project) => (
                <div key={project.id} className="border border-gray-300 rounded p-4 bg-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-900">{project.name}</h3>
                    <div className="text-xs text-gray-600 bg-gray-200 px-2 py-1 rounded">
                      {project.startDate} - {project.endDate || 'Active'}
                    </div>
                  </div>
                  
                  {project.description && (
                    <p className="text-sm text-gray-700 mb-3">{project.description}</p>
                  )}
                  
                  {project.technologies.length > 0 && (
                    <div className="mb-3">
                      <div className="text-gray-600 text-xs mb-1">// Tech Stack</div>
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech, idx) => (
                          <span key={idx} className="text-xs bg-gray-900 text-green-400 px-2 py-1 rounded font-mono">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-2 text-xs">
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" 
                         className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                        DEMO
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" 
                         className="bg-gray-700 text-white px-3 py-1 rounded hover:bg-gray-800">
                        SOURCE
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Education */}
          {education.length > 0 && (
            <div className="bg-white p-6 rounded border border-gray-300">
              <div className="text-gray-600 text-sm mb-4">/* EDUCATION */</div>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="border-l-4 border-blue-500 pl-3">
                    <h3 className="font-bold text-sm">{edu.degree}</h3>
                    <p className="text-blue-600 text-sm">{edu.school}</p>
                    <p className="text-xs text-gray-600">{edu.startDate} - {edu.endDate}</p>
                    {edu.gpa && <p className="text-xs text-gray-600">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div className="bg-white p-6 rounded border border-gray-300">
              <div className="text-gray-600 text-sm mb-4">/* CERTIFICATIONS */</div>
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div key={cert.id} className="border-l-4 border-yellow-500 pl-3">
                    <h3 className="font-bold text-sm">{cert.name}</h3>
                    <p className="text-yellow-600 text-sm">{cert.issuer}</p>
                    <p className="text-xs text-gray-600">{cert.date}</p>
                    {cert.credentialId && (
                      <p className="text-xs text-gray-600 font-mono">ID: {cert.credentialId}</p>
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