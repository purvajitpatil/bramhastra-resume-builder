import React from 'react';
import { Resume } from '@/types/resume';
import { Phone, Mail, MapPin, Globe, Github, Linkedin, Calendar } from 'lucide-react';

interface ProfessionalTemplateProps {
  resume: Resume;
}

export function ProfessionalTemplate({ resume }: ProfessionalTemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects, certifications } = resume;

  return (
    <div className="font-sans bg-white text-gray-900 min-h-full" style={{
      width: '100%',
      minHeight: '297mm',
      boxSizing: 'border-box',
      padding: '20mm 15mm',
      fontSize: '10pt',
      lineHeight: '1.3'
    }}>
      {/* Header Section */}
      <header className="mb-6" style={{ pageBreakAfter: 'avoid', breakAfter: 'avoid' }}>
        <div className="text-center border-b-2 border-blue-600 pb-3">
          <h1 className="text-2xl font-bold text-gray-900 mb-1 tracking-wide">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <div className="text-base text-blue-600 font-medium mb-2">
            {/* You can add a job title here if needed */}
          </div>
          
          {/* Contact Information */}
          <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-600">
            {personalInfo.email && (
              <div className="flex items-center gap-1">
                <Mail size={12} className="text-blue-600" />
                <a href={`mailto:${personalInfo.email}`} className="hover:text-blue-600">
                  {personalInfo.email}
                </a>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-1">
                <Phone size={12} className="text-blue-600" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {(personalInfo.city || personalInfo.state) && (
              <div className="flex items-center gap-1">
                <MapPin size={12} className="text-blue-600" />
                <span>{personalInfo.city}{personalInfo.city && personalInfo.state ? ', ' : ''}{personalInfo.state}</span>
              </div>
            )}
          </div>
          
          {/* Social Links */}
          <div className="flex flex-wrap justify-center gap-3 mt-2 text-xs">
            {personalInfo.linkedin && (
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline">
                <Linkedin size={12} />
                LinkedIn
              </a>
            )}
            {personalInfo.github && (
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline">
                <Github size={12} />
                GitHub
              </a>
            )}
            {personalInfo.website && (
              <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline">
                <Globe size={12} />
                Portfolio
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Professional Summary */}
      {summary && (
        <section className="mb-4" style={{ pageBreakInside: 'avoid', breakInside: 'avoid' }}>
          <h2 className="text-base font-bold text-gray-900 mb-2 border-b border-gray-300 pb-1">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm">{summary}</p>
        </section>
      )}

      {/* Professional Experience */}
      {experience.length > 0 && (
        <section className="mb-4" style={{ pageBreakInside: 'avoid', breakInside: 'avoid' }}>
          <h2 className="text-base font-bold text-gray-900 mb-3 border-b border-gray-300 pb-1">
            PROFESSIONAL EXPERIENCE
          </h2>
          <div className="space-y-3">
            {experience.map((exp, index) => (
              <div key={exp.id} className="relative" style={{ 
                pageBreakInside: 'avoid', 
                breakInside: 'avoid',
                pageBreakBefore: index > 0 ? 'auto' : 'auto'
              }}>
                <div className="flex justify-between items-start mb-1">
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-900">{exp.jobTitle}</h3>
                    <div className="text-blue-600 font-medium text-xs">{exp.company}</div>
                    {exp.location && <div className="text-xs text-gray-600">{exp.location}</div>}
                  </div>
                  <div className="text-xs text-gray-600 text-right ml-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={10} />
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </div>
                  </div>
                </div>
                
                {exp.description && (
                  <p className="text-gray-700 mb-2 leading-relaxed text-xs">{exp.description}</p>
                )}
                
                {exp.achievements.filter(Boolean).length > 0 && (
                  <ul className="text-gray-700 space-y-0.5 text-xs">
                    {exp.achievements.filter(Boolean).map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1 text-xs">•</span>
                        <span className="leading-relaxed">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-4" style={{ pageBreakInside: 'avoid', breakInside: 'avoid' }}>
          <h2 className="text-base font-bold text-gray-900 mb-3 border-b border-gray-300 pb-1">
            EDUCATION
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start" style={{ 
                pageBreakInside: 'avoid', 
                breakInside: 'avoid' 
              }}>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-gray-900">{edu.degree}</h3>
                  <div className="text-blue-600 font-medium text-xs">{edu.school}</div>
                  {edu.location && <div className="text-xs text-gray-600">{edu.location}</div>}
                  {edu.gpa && <div className="text-xs text-gray-600">GPA: {edu.gpa}</div>}
                </div>
                <div className="text-xs text-gray-600 text-right ml-3">
                  {edu.startDate} - {edu.endDate}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-4" style={{ pageBreakInside: 'avoid', breakInside: 'avoid' }}>
          <h2 className="text-base font-bold text-gray-900 mb-3 border-b border-gray-300 pb-1">
            TECHNICAL SKILLS
          </h2>
          <div className="space-y-2">
            {Object.entries(
              skills.reduce((acc, skill) => {
                if (!acc[skill.category]) acc[skill.category] = [];
                acc[skill.category].push(skill);
                return acc;
              }, {} as Record<string, typeof skills>)
            ).map(([category, categorySkills]) => (
              <div key={category} style={{ pageBreakInside: 'avoid', breakInside: 'avoid' }}>
                <h4 className="font-semibold text-gray-900 text-xs mb-1">{category}:</h4>
                <div className="flex flex-wrap gap-1">
                  {categorySkills.map((skill, index) => (
                    <span key={skill.id} className="text-xs text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-4" style={{ pageBreakInside: 'avoid', breakInside: 'avoid' }}>
          <h2 className="text-base font-bold text-gray-900 mb-3 border-b border-gray-300 pb-1">
            KEY PROJECTS
          </h2>
          <div className="space-y-3">
            {projects.map((project, index) => (
              <div key={project.id} className="border-l-4 border-blue-600 pl-3" style={{ 
                pageBreakInside: 'avoid', 
                breakInside: 'avoid',
                pageBreakBefore: index > 0 ? 'auto' : 'auto'
              }}>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-sm font-bold text-gray-900">{project.name}</h3>
                  <div className="text-xs text-gray-600 text-right ml-3">
                    {project.startDate} - {project.endDate || 'Ongoing'}
                  </div>
                </div>
                
                {project.description && (
                  <p className="text-gray-700 mb-1 leading-relaxed text-xs">{project.description}</p>
                )}
                
                {project.technologies.length > 0 && (
                  <div className="mb-1">
                    <span className="text-xs font-medium text-gray-600">Technologies: </span>
                    <span className="text-xs text-gray-700">
                      {project.technologies.join(', ')}
                    </span>
                  </div>
                )}
                
                <div className="flex gap-3 text-xs">
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      Live Demo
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
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="mb-4" style={{ pageBreakInside: 'avoid', breakInside: 'avoid' }}>
          <h2 className="text-base font-bold text-gray-900 mb-3 border-b border-gray-300 pb-1">
            CERTIFICATIONS
          </h2>
          <div className="space-y-2">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between items-start" style={{ 
                pageBreakInside: 'avoid', 
                breakInside: 'avoid' 
              }}>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-gray-900">{cert.name}</h3>
                  <div className="text-blue-600 font-medium text-xs">{cert.issuer}</div>
                  {cert.credentialId && (
                    <div className="text-xs text-gray-600">Credential ID: {cert.credentialId}</div>
                  )}
                </div>
                <div className="text-xs text-gray-600 text-right ml-3">
                  <div>{cert.date}</div>
                  {cert.expiryDate && (
                    <div className="text-xs">Expires: {cert.expiryDate}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}