import React, { useEffect, useRef, useState } from 'react';
import { Resume } from '@/types/resume';
import { ProfessionalTemplate } from './templates/ProfessionalTemplate';
import { ModernTemplate } from './templates/ModernTemplate';
import { CreativeTemplate } from './templates/CreativeTemplate';
import { TechnicalTemplate } from './templates/TechnicalTemplate';
import { ExecutiveTemplate } from './templates/ExecutiveTemplate';
import { MinimalistTemplate } from './templates/MinimalistTemplate';
import { AcademicTemplate } from './templates/AcademicTemplate';
import { StartupTemplate } from './templates/StartupTemplate';
import { GraphicTemplate } from './templates/GraphicTemplate';
import { TechModernTemplate } from './templates/TechModernTemplate';

interface MultiTemplatePreviewProps {
  resume: Resume;
}

const A4_WIDTH_PX = 794; // 210mm at 96 DPI

export function MultiTemplatePreview({ resume }: MultiTemplatePreviewProps) {
  // Shrink the A4 page to the width of the panel. The export reads #resume-preview, which stays at full size.
  const panelRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const observer = new ResizeObserver(([entry]) => setZoom(Math.min(1, entry.contentRect.width / A4_WIDTH_PX)));
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  const renderTemplate = () => {
    switch (resume.template) {
      case 'modern':
        return <ModernTemplate resume={resume} />;
      case 'creative':
        return <CreativeTemplate resume={resume} />;
      case 'technical':
        return <TechnicalTemplate resume={resume} />;
      case 'executive':
        return <ExecutiveTemplate resume={resume} />;
      case 'minimalist':
        return <MinimalistTemplate resume={resume} />;
      case 'academic':
        return <AcademicTemplate resume={resume} />;
      case 'startup':
        return <StartupTemplate resume={resume} />;
      case 'graphic':
        return <GraphicTemplate resume={resume} />;
      case 'techmodern':
        return <TechModernTemplate resume={resume} />;
      case 'professional':
      default:
        return <ProfessionalTemplate resume={resume} />;
    }
  };

  return (
    <div ref={panelRef} className="w-full overflow-hidden">
    <div style={{ zoom }}>
    <div id="resume-preview" className="bg-white text-black w-full">
      <div className="min-h-[297mm] w-[210mm] mx-auto shadow-lg bg-white" style={{ 
        width: '210mm', 
        minHeight: '297mm',
        maxWidth: '210mm',
        boxSizing: 'border-box'
      }}>
        {renderTemplate()}
      </div>
    </div>
    </div>
    </div>
  );
}