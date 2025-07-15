import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Resume } from '@/types/resume';
import { Phone, Mail, MapPin, Globe, Github, Linkedin, Calendar } from 'lucide-react';

interface ResumePreviewProps {
  resume: Resume;
}

export function ResumePreview({ resume }: ResumePreviewProps) {
  const { personalInfo, summary, experience, education, skills, projects, certifications } = resume;

  return (
    <Card className="h-fit sticky top-6 shadow-lg border-0 bg-gradient-to-br from-card to-resume-light/50">
      <CardHeader>
        <CardTitle className="text-center">Resume Preview</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div id="resume-preview" className="bg-white text-black p-8 max-h-[800px] overflow-y-auto">
          {/* Header */}
          <div className="text-center mb-8 border-b border-gray-200 pb-6">
            <h1 className="text-3xl font-bold text-resume-navy mb-2">
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm text-resume-gray">
              {personalInfo.email && (
                <div className="flex items-center gap-1">
                  <Mail size={14} />
                  <a href={`mailto:${personalInfo.email}`} className="hover:text-resume-blue">
                    {personalInfo.email}
                  </a>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-1">
                  <Phone size={14} />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
              {(personalInfo.city || personalInfo.state) && (
                <div className="flex items-center gap-1">
                  <MapPin size={14} />
                  <span>{personalInfo.city}{personalInfo.city && personalInfo.state ? ', ' : ''}{personalInfo.state}</span>
                </div>
              )}
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 mt-2 text-sm">
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-resume-blue hover:underline">
                  <Linkedin size={14} />
                  LinkedIn
                </a>
              )}
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-resume-blue hover:underline">
                  <Github size={14} />
                  GitHub
                </a>
              )}
              {personalInfo.website && (
                <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-resume-blue hover:underline">
                  <Globe size={14} />
                  Website
                </a>
              )}
            </div>
          </div>

          {/* Professional Summary */}
          {summary && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-resume-navy border-b border-gray-200 pb-2 mb-3">
                Professional Summary
              </h2>
              <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-resume-navy border-b border-gray-200 pb-2 mb-3">
                Professional Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="font-bold text-resume-navy">{exp.jobTitle}</h3>
                        <p className="text-resume-blue font-medium">{exp.company}</p>
                        {exp.location && <p className="text-sm text-resume-gray">{exp.location}</p>}
                      </div>
                      <div className="text-sm text-resume-gray text-right">
                        <div className="flex items-center gap-1">
                          <Calendar size={12} />
                          {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                        </div>
                      </div>
                    </div>
                    {exp.description && (
                      <p className="text-sm text-gray-700 mb-2 leading-relaxed">{exp.description}</p>
                    )}
                    {exp.achievements.filter(Boolean).length > 0 && (
                      <ul className="text-sm text-gray-700 space-y-1">
                        {exp.achievements.filter(Boolean).map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-resume-blue mt-1.5">•</span>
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

          {/* Education */}
          {education.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-resume-navy border-b border-gray-200 pb-2 mb-3">
                Education
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-resume-navy">{edu.degree}</h3>
                        <p className="text-resume-blue font-medium">{edu.school}</p>
                        {edu.location && <p className="text-sm text-resume-gray">{edu.location}</p>}
                        {edu.gpa && <p className="text-sm text-resume-gray">GPA: {edu.gpa}</p>}
                      </div>
                      <div className="text-sm text-resume-gray">
                        {edu.startDate} - {edu.endDate}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-resume-navy border-b border-gray-200 pb-2 mb-3">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {Object.entries(
                  skills.reduce((acc, skill) => {
                    if (!acc[skill.category]) acc[skill.category] = [];
                    acc[skill.category].push(skill);
                    return acc;
                  }, {} as Record<string, typeof skills>)
                ).map(([category, categorySkills]) => (
                  <div key={category}>
                    <h4 className="font-medium text-resume-navy text-sm mb-1">{category}:</h4>
                    <div className="flex flex-wrap gap-1">
                      {categorySkills.map((skill) => (
                        <span key={skill.id} className="text-sm text-gray-700">
                          {skill.name}{categorySkills.indexOf(skill) < categorySkills.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-resume-navy border-b border-gray-200 pb-2 mb-3">
                Projects
              </h2>
              <div className="space-y-3">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-resume-navy">{project.name}</h3>
                      <div className="text-sm text-resume-gray">
                        {project.startDate} - {project.endDate || 'Ongoing'}
                      </div>
                    </div>
                    {project.description && (
                      <p className="text-sm text-gray-700 mb-2">{project.description}</p>
                    )}
                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-1">
                        <span className="text-sm font-medium text-resume-gray">Technologies:</span>
                        {project.technologies.map((tech, idx) => (
                          <span key={idx} className="text-sm text-gray-700">
                            {tech}{idx < project.technologies.length - 1 ? ', ' : ''}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-4 text-sm">
                      {project.url && (
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-resume-blue hover:underline">
                          Live Demo
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-resume-blue hover:underline">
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
            <div className="mb-6">
              <h2 className="text-xl font-bold text-resume-navy border-b border-gray-200 pb-2 mb-3">
                Certifications
              </h2>
              <div className="space-y-2">
                {certifications.map((cert) => (
                  <div key={cert.id} className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-resume-navy">{cert.name}</h3>
                      <p className="text-resume-blue text-sm">{cert.issuer}</p>
                      {cert.credentialId && (
                        <p className="text-xs text-resume-gray">ID: {cert.credentialId}</p>
                      )}
                    </div>
                    <div className="text-sm text-resume-gray text-right">
                      <div>{cert.date}</div>
                      {cert.expiryDate && (
                        <div className="text-xs">Expires: {cert.expiryDate}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}