import jsPDF from 'jspdf';
import { toPng } from 'html-to-image';
import { Resume } from '@/types/resume';

export async function exportToPDF(resume: Resume) {
  try {
    const element = document.getElementById('resume-preview');
    if (!element) {
      throw new Error('Resume preview element not found');
    }

    // Store original styles
    const originalStyles = {
      width: element.style.width,
      height: element.style.height,
      padding: element.style.padding,
      margin: element.style.margin,
      boxSizing: element.style.boxSizing,
      overflow: element.style.overflow,
      transform: element.style.transform
    };

    // Set element to A4 dimensions for export
    element.style.width = '210mm';
    element.style.height = 'auto';
    element.style.padding = '0';
    element.style.margin = '0';
    element.style.boxSizing = 'border-box';
    element.style.overflow = 'visible';
    element.style.transform = 'none';

    // Wait for layout to update
    await new Promise(resolve => setTimeout(resolve, 300));

    // A4 dimensions in mm
    const a4WidthMm = 210;
    const a4HeightMm = 297;
    
    // Convert mm to pixels (96 DPI)
    const mmToPx = 3.779527559;
    const a4WidthPx = a4WidthMm * mmToPx;
    const a4HeightPx = a4HeightMm * mmToPx;

    // Get the actual content height in pixels
    const contentHeightPx = element.scrollHeight;
    
    // A one-page resume measures 1123px against 1122.52px, so ignore overflow under a pixel
    const pagesNeeded = Math.max(1, Math.ceil((contentHeightPx - 1) / a4HeightPx));

    // Create PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Render the entire content as one image, at twice the size so that text stays sharp
    const PIXEL_RATIO = 2;
    const fullDataUrl = await toPng(element, {
      quality: 1,
      pixelRatio: PIXEL_RATIO,
      width: a4WidthPx,
      height: contentHeightPx,
      backgroundColor: '#ffffff',
      style: {
        width: a4WidthPx + 'px',
        height: contentHeightPx + 'px',
        padding: '0',
        margin: '0',
        transform: 'none',
      },
    });

    // Add pages to PDF
    for (let page = 0; page < pagesNeeded; page++) {
      if (page > 0) {
        pdf.addPage();
      }

      // Calculate the portion of the image to show on this page
      const startY = page * a4HeightPx;
      const endY = Math.min((page + 1) * a4HeightPx, contentHeightPx);
      const pageHeight = endY - startY;

      // Create a canvas to extract this page's portion
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      await new Promise((resolve) => {
        img.onload = () => {
          canvas.width = a4WidthPx * PIXEL_RATIO;
          canvas.height = pageHeight * PIXEL_RATIO;
          
          if (ctx) {
            // Draw the portion of the image for this page
            ctx.drawImage(
              img,
              0, startY * PIXEL_RATIO, canvas.width, canvas.height,  // Source rectangle
              0, 0, canvas.width, canvas.height        // Destination rectangle
            );
          }
          resolve(true);
        };
        img.src = fullDataUrl;
      });

      // Convert canvas to data URL and add to PDF
      const pageDataUrl = canvas.toDataURL('image/png');
      
      // Scale the image to fit the A4 page properly
      const imgAspectRatio = a4WidthPx / pageHeight;
      const pageAspectRatio = a4WidthMm / a4HeightMm;
      
      let imgWidth = a4WidthMm;
      let imgHeight = a4HeightMm;
      
      // If the content is shorter than a full page, scale it down
      if (pageHeight < a4HeightPx) {
        const scale = pageHeight / a4HeightPx;
        imgHeight = a4HeightMm * scale;
      }
      
      pdf.addImage(pageDataUrl, 'PNG', 0, 0, imgWidth, imgHeight);
    }

    // Restore original styles
    element.style.width = originalStyles.width;
    element.style.height = originalStyles.height;
    element.style.padding = originalStyles.padding;
    element.style.margin = originalStyles.margin;
    element.style.boxSizing = originalStyles.boxSizing;
    element.style.overflow = originalStyles.overflow;
    element.style.transform = originalStyles.transform;

    // Save PDF
    const firstName = resume.personalInfo.firstName || 'Resume';
    const lastName = resume.personalInfo.lastName || 'Document';
    const fileName = `${firstName}_${lastName}_Resume.pdf`;
    pdf.save(fileName);

  } catch (error) {
    console.error('Error exporting PDF:', error);
    throw new Error('Failed to export PDF. Please try again.');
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