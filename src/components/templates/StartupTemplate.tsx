import React from 'react';
import { Resume } from '@/types/resume';

interface StartupTemplateProps {
  resume: Resume;
}

export function StartupTemplate({ resume }: StartupTemplateProps) {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-white text-gray-900 min-h-[297mm] w-[210mm] mx-auto shadow-lg">
      {/* Sidebar */}
      <div className="flex">
        <div className="w-1/3 bg-gradient-to-b from-blue-600 to-blue-800 text-white p-6">
          {/* Profile Photo Placeholder */}
          <div className="w-32 h-32 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center">
            <div className="text-4xl font-bold">
              {resume.personalInfo.firstName[0]}{resume.personalInfo.lastName[0]}
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-3 text-sm">
            <div>
              <h3 className="font-semibold text-blue-100 mb-2">CONTACT</h3>
              <p className="break-words">{resume.personalInfo.email}</p>
              <p>{resume.personalInfo.phone}</p>
              <p>{resume.personalInfo.city}, {resume.personalInfo.state}</p>
            </div>
            
            {/* Links */}
            <div className="space-y-1">
              {resume.personalInfo.linkedin && (
                <p className="break-words">{resume.personalInfo.linkedin}</p>
              )}
              {resume.personalInfo.website && (
                <p className="break-words">{resume.personalInfo.website}</p>
              )}
              {resume.personalInfo.github && (
                <p className="break-words">{resume.personalInfo.github}</p>
              )}
            </div>
          </div>

          {/* Skills */}
          {resume.skills.length > 0 && (
            <div className="mt-8">
              <h3 className="font-semibold text-blue-100 mb-3">CORE SKILLS</h3>
              <div className="space-y-2">
                {resume.skills.slice(0, 8).map((skill, index) => (
                  <div key={index} className="text-sm">
                    <div className="flex justify-between mb-1">
                      <span>{skill.name}</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div 
                        className="bg-white rounded-full h-2" 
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
            </div>
          )}

          {/* Certifications */}
          {resume.certifications.length > 0 && (
            <div className="mt-8">
              <h3 className="font-semibold text-blue-100 mb-3">CERTIFICATIONS</h3>
              <div className="space-y-2 text-sm">
                {resume.certifications.map((cert, index) => (
                  <div key={index}>
                    <p className="font-medium">{cert.name}</p>
                    <p className="text-blue-200 text-xs">{cert.issuer} • {cert.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="w-2/3 p-8">
          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              {resume.personalInfo.firstName} {resume.personalInfo.lastName}
            </h1>
            <div className="w-16 h-1 bg-blue-600 mb-4"></div>
            {resume.summary && (
              <p className="text-gray-600 leading-relaxed">
                {resume.summary}
              </p>
            )}
          </header>

          {/* Experience */}
          {resume.experience.length > 0 && (
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="w-3 h-3 bg-blue-600 rounded-full mr-3"></span>
                EXPERIENCE
              </h2>
              <div className="space-y-6">
                {resume.experience.map((exp, index) => (
                  <div key={index} className="relative pl-6 border-l-2 border-blue-200">
                    <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-2 top-0"></div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{exp.jobTitle}</h3>
                        <p className="text-blue-600 font-medium">{exp.company}</p>
                      </div>
                      <div className="text-right text-sm text-gray-500">
                        <p>{exp.startDate} - {exp.endDate}</p>
                        <p>{exp.location}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-2">{exp.description}</p>
                    <ul className="text-gray-600 text-sm space-y-1">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start">
                          <span className="text-blue-600 mr-2">▸</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {resume.projects.length > 0 && (
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="w-3 h-3 bg-blue-600 rounded-full mr-3"></span>
                KEY PROJECTS
              </h2>
              <div className="grid gap-4">
                {resume.projects.map((project, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-600">
                    <h3 className="font-semibold text-gray-800 mb-1">{project.name}</h3>
                    <p className="text-blue-600 text-sm mb-2">{project.technologies.join(', ')}</p>
                    <p className="text-gray-700 text-sm">{project.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {resume.education.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="w-3 h-3 bg-blue-600 rounded-full mr-3"></span>
                EDUCATION
              </h2>
              <div className="space-y-4">
                {resume.education.map((edu, index) => (
                  <div key={index} className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                      <p className="text-blue-600">{edu.school}</p>
                      {edu.gpa && <p className="text-gray-600 text-sm">GPA: {edu.gpa}</p>}
                    </div>
                    <div className="text-right text-sm text-gray-500">
                      <p>{edu.startDate} - {edu.endDate}</p>
                      <p>{edu.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}