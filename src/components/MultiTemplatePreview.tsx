import React from 'react';
import { Resume } from '@/types/resume';
import { ProfessionalTemplate } from './templates/ProfessionalTemplate';
import { ModernTemplate } from './templates/ModernTemplate';
import { CreativeTemplate } from './templates/CreativeTemplate';
import { TechnicalTemplate } from './templates/TechnicalTemplate';
import { ExecutiveTemplate } from './templates/ExecutiveTemplate';
import { MinimalistTemplate } from './templates/MinimalistTemplate';

interface MultiTemplatePreviewProps {
  resume: Resume;
}

export function MultiTemplatePreview({ resume }: MultiTemplatePreviewProps) {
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
      case 'professional':
      default:
        return <ProfessionalTemplate resume={resume} />;
    }
  };

  return (
    <div id="resume-preview" className="bg-white text-black max-h-[800px] overflow-y-auto">
      {renderTemplate()}
    </div>
  );
}