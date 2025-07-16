import React from 'react';
import { Resume } from '@/types/resume';

interface AcademicTemplateProps {
  resume: Resume;
}

export function AcademicTemplate({ resume }: AcademicTemplateProps) {
  return (
    <div className="bg-white text-gray-900 font-serif min-h-[297mm] w-[210mm] mx-auto p-8 shadow-lg">
      {/* Header */}
      <header className="text-center border-b-2 border-gray-800 pb-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {resume.personalInfo.firstName} {resume.personalInfo.lastName}
        </h1>
        <div className="text-gray-600 space-y-1">
          <p>{resume.personalInfo.email} • {resume.personalInfo.phone}</p>
          <p>{resume.personalInfo.city}, {resume.personalInfo.state}</p>
          {resume.personalInfo.website && <p>{resume.personalInfo.website}</p>}
        </div>
      </header>

      {/* Professional Summary */}
      {resume.summary && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1">
            RESEARCH INTERESTS
          </h2>
          <p className="text-gray-700 leading-relaxed text-justify">
            {resume.summary}
          </p>
        </section>
      )}

      {/* Education */}
      {resume.education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1">
            EDUCATION
          </h2>
          <div className="space-y-4">
            {resume.education.map((edu, index) => (
              <div key={index}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                    <p className="text-gray-600 italic">{edu.school}</p>
                    {edu.gpa && <p className="text-gray-600">GPA: {edu.gpa}</p>}
                  </div>
                  <div className="text-right text-gray-600">
                    <p>{edu.startDate} - {edu.endDate}</p>
                    <p>{edu.location}</p>
                  </div>
                </div>
                {edu.honors && edu.honors.length > 0 && (
                  <p className="text-gray-600 mt-2">
                    <span className="font-medium">Honors:</span> {edu.honors.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {resume.experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1">
            RESEARCH & TEACHING EXPERIENCE
          </h2>
          <div className="space-y-4">
            {resume.experience.map((exp, index) => (
              <div key={index}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-800">{exp.jobTitle}</h3>
                    <p className="text-gray-600 italic">{exp.company}</p>
                  </div>
                  <div className="text-right text-gray-600">
                    <p>{exp.startDate} - {exp.endDate}</p>
                    <p>{exp.location}</p>
                  </div>
                </div>
                <div className="text-gray-700 mb-2">
                  <p>{exp.description}</p>
                </div>
                <ul className="text-gray-700 space-y-1 ml-4">
                  {exp.achievements.map((achievement, achieveIndex) => (
                    <li key={achieveIndex} className="list-disc">
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects - Publications */}
      {resume.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1">
            PUBLICATIONS & RESEARCH
          </h2>
          <div className="space-y-3">
            {resume.projects.map((project, index) => (
              <div key={index}>
                <h3 className="font-semibold text-gray-800">{project.name}</h3>
                <p className="text-gray-600 italic mb-1">{project.technologies.join(', ')}</p>
                <p className="text-gray-700">{project.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {resume.skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1">
            TECHNICAL SKILLS
          </h2>
          <div className="text-gray-700">
            <p>{resume.skills.map(skill => skill.name).join(' • ')}</p>
          </div>
        </section>
      )}

      {/* Certifications */}
      {resume.certifications.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3 border-b border-gray-300 pb-1">
            AWARDS & HONORS
          </h2>
          <div className="space-y-2">
            {resume.certifications.map((cert, index) => (
              <div key={index} className="flex justify-between">
                <div>
                  <h3 className="font-medium text-gray-800">{cert.name}</h3>
                  <p className="text-gray-600">{cert.issuer}</p>
                </div>
                <p className="text-gray-600">{cert.date}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}