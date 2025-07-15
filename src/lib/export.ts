import jsPDF from 'jspdf';
import html2canvas from 'html-to-image';
import { Resume } from '@/types/resume';

export async function exportToPDF(resume: Resume) {
  try {
    const element = document.getElementById('resume-preview');
    if (!element) {
      throw new Error('Resume preview element not found');
    }

    // Create canvas from HTML element
    const canvas = await html2canvas.toPng(element, {
      quality: 1,
      pixelRatio: 2,
      backgroundColor: '#ffffff',
    });

    // Create PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Convert canvas to image and add to PDF
    const imgData = canvas;
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 295; // A4 height in mm
    const imgHeight = (element.offsetHeight * imgWidth) / element.offsetWidth;
    let heightLeft = imgHeight;

    let position = 0;

    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add additional pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Download the PDF
    const fileName = `${resume.personalInfo.firstName}_${resume.personalInfo.lastName}_Resume.pdf`;
    pdf.save(fileName);
  } catch (error) {
    console.error('Error exporting PDF:', error);
    throw new Error('Failed to export PDF');
  }
}

export async function exportToWord(resume: Resume) {
  try {
    const { personalInfo, summary, experience, education, skills, projects, certifications } = resume;
    
    // Create HTML content for Word export
    let htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${personalInfo.firstName} ${personalInfo.lastName} - Resume</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; margin: 40px; }
          .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }
          .name { font-size: 28px; font-weight: bold; color: #2c3e50; margin-bottom: 10px; }
          .contact { font-size: 14px; color: #666; }
          .section { margin-bottom: 25px; }
          .section-title { font-size: 18px; font-weight: bold; color: #2c3e50; border-bottom: 1px solid #bdc3c7; padding-bottom: 5px; margin-bottom: 15px; }
          .job-title { font-weight: bold; color: #2c3e50; }
          .company { color: #3498db; font-weight: 500; }
          .date { color: #7f8c8d; font-size: 14px; }
          .achievement { margin-left: 20px; margin-bottom: 5px; }
          .skills-category { margin-bottom: 10px; }
          .skills-list { margin-left: 20px; }
        </style>
      </head>
      <body>
    `;

    // Header
    htmlContent += `
      <div class="header">
        <div class="name">${personalInfo.firstName} ${personalInfo.lastName}</div>
        <div class="contact">
    `;
    
    if (personalInfo.email) htmlContent += `${personalInfo.email} | `;
    if (personalInfo.phone) htmlContent += `${personalInfo.phone} | `;
    if (personalInfo.city || personalInfo.state) {
      htmlContent += `${personalInfo.city}${personalInfo.city && personalInfo.state ? ', ' : ''}${personalInfo.state}`;
    }
    
    htmlContent += `</div>`;
    
    if (personalInfo.linkedin || personalInfo.github || personalInfo.website) {
      htmlContent += `<div class="contact" style="margin-top: 5px;">`;
      if (personalInfo.linkedin) htmlContent += `LinkedIn: ${personalInfo.linkedin} | `;
      if (personalInfo.github) htmlContent += `GitHub: ${personalInfo.github} | `;
      if (personalInfo.website) htmlContent += `Website: ${personalInfo.website}`;
      htmlContent += `</div>`;
    }
    
    htmlContent += `</div>`;

    // Professional Summary
    if (summary) {
      htmlContent += `
        <div class="section">
          <div class="section-title">Professional Summary</div>
          <p>${summary}</p>
        </div>
      `;
    }

    // Experience
    if (experience.length > 0) {
      htmlContent += `
        <div class="section">
          <div class="section-title">Professional Experience</div>
      `;
      
      experience.forEach(exp => {
        htmlContent += `
          <div style="margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: start;">
              <div>
                <div class="job-title">${exp.jobTitle}</div>
                <div class="company">${exp.company}</div>
                ${exp.location ? `<div style="font-size: 14px; color: #7f8c8d;">${exp.location}</div>` : ''}
              </div>
              <div class="date">${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}</div>
            </div>
            ${exp.description ? `<p style="margin: 10px 0;">${exp.description}</p>` : ''}
            ${exp.achievements.filter(Boolean).length > 0 ? `
              <ul>
                ${exp.achievements.filter(Boolean).map(achievement => `<li>${achievement}</li>`).join('')}
              </ul>
            ` : ''}
          </div>
        `;
      });
      
      htmlContent += `</div>`;
    }

    // Education
    if (education.length > 0) {
      htmlContent += `
        <div class="section">
          <div class="section-title">Education</div>
      `;
      
      education.forEach(edu => {
        htmlContent += `
          <div style="margin-bottom: 15px;">
            <div style="display: flex; justify-content: space-between;">
              <div>
                <div class="job-title">${edu.degree}</div>
                <div class="company">${edu.school}</div>
                ${edu.location ? `<div style="font-size: 14px; color: #7f8c8d;">${edu.location}</div>` : ''}
                ${edu.gpa ? `<div style="font-size: 14px; color: #7f8c8d;">GPA: ${edu.gpa}</div>` : ''}
              </div>
              <div class="date">${edu.startDate} - ${edu.endDate}</div>
            </div>
          </div>
        `;
      });
      
      htmlContent += `</div>`;
    }

    // Skills
    if (skills.length > 0) {
      const groupedSkills = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) acc[skill.category] = [];
        acc[skill.category].push(skill);
        return acc;
      }, {} as Record<string, typeof skills>);

      htmlContent += `
        <div class="section">
          <div class="section-title">Technical Skills</div>
      `;
      
      Object.entries(groupedSkills).forEach(([category, categorySkills]) => {
        htmlContent += `
          <div class="skills-category">
            <strong>${category}:</strong> 
            ${categorySkills.map(skill => skill.name).join(', ')}
          </div>
        `;
      });
      
      htmlContent += `</div>`;
    }

    // Projects
    if (projects.length > 0) {
      htmlContent += `
        <div class="section">
          <div class="section-title">Projects</div>
      `;
      
      projects.forEach(project => {
        htmlContent += `
          <div style="margin-bottom: 15px;">
            <div style="display: flex; justify-content: space-between;">
              <div class="job-title">${project.name}</div>
              <div class="date">${project.startDate} - ${project.endDate || 'Ongoing'}</div>
            </div>
            ${project.description ? `<p style="margin: 5px 0;">${project.description}</p>` : ''}
            ${project.technologies.length > 0 ? `
              <div style="margin: 5px 0;">
                <strong>Technologies:</strong> ${project.technologies.join(', ')}
              </div>
            ` : ''}
            <div style="margin: 5px 0; font-size: 14px;">
              ${project.url ? `<a href="${project.url}">Live Demo</a>` : ''}
              ${project.url && project.github ? ' | ' : ''}
              ${project.github ? `<a href="${project.github}">GitHub</a>` : ''}
            </div>
          </div>
        `;
      });
      
      htmlContent += `</div>`;
    }

    // Certifications
    if (certifications.length > 0) {
      htmlContent += `
        <div class="section">
          <div class="section-title">Certifications</div>
      `;
      
      certifications.forEach(cert => {
        htmlContent += `
          <div style="margin-bottom: 10px;">
            <div style="display: flex; justify-content: space-between;">
              <div>
                <div class="job-title">${cert.name}</div>
                <div class="company">${cert.issuer}</div>
                ${cert.credentialId ? `<div style="font-size: 12px; color: #7f8c8d;">ID: ${cert.credentialId}</div>` : ''}
              </div>
              <div class="date">
                ${cert.date}
                ${cert.expiryDate ? `<br><small>Expires: ${cert.expiryDate}</small>` : ''}
              </div>
            </div>
          </div>
        `;
      });
      
      htmlContent += `</div>`;
    }

    htmlContent += `
      </body>
      </html>
    `;

    // Create and download the file
    const blob = new Blob([htmlContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${personalInfo.firstName}_${personalInfo.lastName}_Resume.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error exporting Word document:', error);
    throw new Error('Failed to export Word document');
  }
}