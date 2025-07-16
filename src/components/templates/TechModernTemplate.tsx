import React from 'react';
import { Resume } from '@/types/resume';

interface TechModernTemplateProps {
  resume: Resume;
}

export function TechModernTemplate({ resume }: TechModernTemplateProps) {
  return (
    <div className="bg-slate-900 text-white min-h-[297mm] w-[210mm] mx-auto shadow-lg font-mono">
      {/* Terminal Header */}
      <div className="bg-slate-800 p-4 border-b border-slate-700">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="ml-4 text-slate-400 text-sm">resume.exe - {resume.personalInfo.firstName.toLowerCase()}_{resume.personalInfo.lastName.toLowerCase()}</span>
        </div>
      </div>

      <div className="p-8">
        {/* Header */}
        <header className="mb-8">
          <div className="text-green-400 text-sm mb-2">$ whoami</div>
          <h1 className="text-4xl font-bold text-green-400 mb-1">
            {resume.personalInfo.firstName} {resume.personalInfo.lastName}
          </h1>
          <div className="text-slate-400 mb-4">
            <p>└── {resume.personalInfo.email} | {resume.personalInfo.phone}</p>
            <p>└── {resume.personalInfo.city}, {resume.personalInfo.state}</p>
            {resume.personalInfo.github && (
              <p>└── github: {resume.personalInfo.github}</p>
            )}
          </div>
          
          {resume.summary && (
            <div className="bg-slate-800 p-4 rounded border-l-4 border-green-400 mt-4">
              <div className="text-green-400 text-sm mb-2">$ cat about.txt</div>
              <p className="text-slate-300">{resume.summary}</p>
            </div>
          )}
        </header>

        {/* Skills */}
        {resume.skills.length > 0 && (
          <section className="mb-8">
            <div className="text-green-400 text-sm mb-2">$ ls -la skills/</div>
            <h2 className="text-2xl font-bold text-blue-400 mb-4">TECHNICAL_SKILLS</h2>
            <div className="grid grid-cols-2 gap-4">
              {resume.skills.reduce((acc: any[], skill, index) => {
                const categoryIndex = acc.findIndex(cat => cat.category === skill.category);
                if (categoryIndex > -1) {
                  acc[categoryIndex].skills.push(skill);
                } else {
                  acc.push({ category: skill.category, skills: [skill] });
                }
                return acc;
              }, []).map((category: any, catIndex: number) => (
                <div key={catIndex} className="bg-slate-800 p-4 rounded">
                  <h3 className="text-yellow-400 font-semibold mb-2">{category.category}/</h3>
                  <div className="space-y-1">
                    {category.skills.map((skill: any, skillIndex: number) => (
                      <div key={skillIndex} className="flex justify-between text-sm">
                        <span className="text-slate-300">├── {skill.name}</span>
                        <span className="text-green-400">{skill.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {resume.experience.length > 0 && (
          <section className="mb-8">
            <div className="text-green-400 text-sm mb-2">$ cd experience/ && ls -la</div>
            <h2 className="text-2xl font-bold text-blue-400 mb-4">WORK_HISTORY</h2>
            <div className="space-y-6">
              {resume.experience.map((exp, index) => (
                <div key={index} className="bg-slate-800 p-4 rounded border border-slate-700">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-yellow-400">{exp.jobTitle}</h3>
                      <p className="text-cyan-400">{exp.company}</p>
                    </div>
                    <div className="text-right text-slate-400 text-sm">
                      <p>{exp.startDate} - {exp.endDate}</p>
                      <p>{exp.location}</p>
                    </div>
                  </div>
                  
                  <div className="text-slate-300 mb-3">
                    <div className="text-green-400 text-sm mb-1">$ cat description.md</div>
                    <p>{exp.description}</p>
                  </div>
                  
                  <div className="text-slate-300">
                    <div className="text-green-400 text-sm mb-1">$ cat achievements.log</div>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start">
                          <span className="text-green-400 mr-2">▶</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {resume.projects.length > 0 && (
          <section className="mb-8">
            <div className="text-green-400 text-sm mb-2">$ cd projects/ && find . -name "*.project"</div>
            <h2 className="text-2xl font-bold text-blue-400 mb-4">REPOSITORIES</h2>
            <div className="grid gap-4">
              {resume.projects.map((project, index) => (
                <div key={index} className="bg-slate-800 p-4 rounded border border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-yellow-400 font-semibold">📁 {project.name}</h3>
                    <span className="text-slate-400 text-sm">{project.startDate} - {project.endDate}</span>
                  </div>
                  
                  <div className="text-slate-300 mb-3">
                    <div className="text-green-400 text-sm mb-1">$ cat README.md</div>
                    <p className="text-sm">{project.description}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="bg-slate-700 text-cyan-400 px-2 py-1 rounded text-xs font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-8">
          {/* Education */}
          {resume.education.length > 0 && (
            <section className="mb-8">
              <div className="text-green-400 text-sm mb-2">$ cat education.config</div>
              <h2 className="text-xl font-bold text-blue-400 mb-4">EDUCATION</h2>
              <div className="space-y-4">
                {resume.education.map((edu, index) => (
                  <div key={index} className="bg-slate-800 p-4 rounded border border-slate-700">
                    <h3 className="text-yellow-400 font-semibold">{edu.degree}</h3>
                    <p className="text-cyan-400">{edu.school}</p>
                    <p className="text-slate-400 text-sm">{edu.startDate} - {edu.endDate}</p>
                    <p className="text-slate-400 text-sm">{edu.location}</p>
                    {edu.gpa && (
                      <p className="text-green-400 text-sm">GPA: {edu.gpa}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {resume.certifications.length > 0 && (
            <section>
              <div className="text-green-400 text-sm mb-2">$ ls certificates/</div>
              <h2 className="text-xl font-bold text-blue-400 mb-4">CERTIFICATIONS</h2>
              <div className="space-y-3">
                {resume.certifications.map((cert, index) => (
                  <div key={index} className="bg-slate-800 p-3 rounded border border-slate-700">
                    <h3 className="text-yellow-400 font-medium text-sm">{cert.name}</h3>
                    <p className="text-cyan-400 text-xs">{cert.issuer}</p>
                    <p className="text-slate-400 text-xs">{cert.date}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-slate-700">
          <div className="text-green-400 text-sm">$ exit</div>
          <div className="text-slate-400 text-xs">Process completed successfully.</div>
        </div>
      </div>
    </div>
  );
}