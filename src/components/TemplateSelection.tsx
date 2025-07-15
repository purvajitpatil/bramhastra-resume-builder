import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ResumeTemplate } from '@/types/resume';
import { Check, Eye } from 'lucide-react';

interface TemplateSelectionProps {
  selectedTemplate: string;
  onTemplateSelect: (templateId: string) => void;
}

const resumeTemplates: ResumeTemplate[] = [
  {
    id: 'professional',
    name: 'Professional',
    description: 'Clean, traditional layout perfect for corporate environments',
    category: 'Professional',
    preview: '/templates/professional.png'
  },
  {
    id: 'modern',
    name: 'Modern Executive',
    description: 'Contemporary design with subtle accents for leadership roles',
    category: 'Modern',
    preview: '/templates/modern.png'
  },
  {
    id: 'creative',
    name: 'Creative Professional',
    description: 'Stylish layout with color accents for creative industries',
    category: 'Creative',
    preview: '/templates/creative.png'
  },
  {
    id: 'technical',
    name: 'Technical Expert',
    description: 'Data-focused layout emphasizing skills and achievements',
    category: 'Professional',
    preview: '/templates/technical.png'
  },
  {
    id: 'executive',
    name: 'Executive Leader',
    description: 'Premium design for C-level and senior management positions',
    category: 'Classic',
    preview: '/templates/executive.png'
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Ultra-clean design focusing on content over decoration',
    category: 'Modern',
    preview: '/templates/minimalist.png'
  }
];

export function TemplateSelection({ selectedTemplate, onTemplateSelect }: TemplateSelectionProps) {
  return (
    <Card className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="text-primary" size={20} />
          Choose Template
        </CardTitle>
        <CardDescription>
          Select a professional template that matches your industry and career level
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {resumeTemplates.map((template) => (
            <div
              key={template.id}
              className={`relative group cursor-pointer transition-all duration-200 ${
                selectedTemplate === template.id
                  ? 'ring-2 ring-primary ring-offset-2'
                  : 'hover:scale-105'
              }`}
              onClick={() => onTemplateSelect(template.id)}
            >
              <Card className="h-full">
                <CardContent className="p-4">
                  {/* Template Preview */}
                  <div className="aspect-[3/4] bg-gradient-to-br from-background to-muted rounded-lg mb-3 flex items-center justify-center relative overflow-hidden">
                    {selectedTemplate === template.id && (
                      <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full p-1 z-10">
                        <Check size={16} />
                      </div>
                    )}
                    <div className="text-muted-foreground text-sm">
                      {template.name} Preview
                    </div>
                  </div>
                  
                  {/* Template Info */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{template.name}</h3>
                      <Badge variant="outline">{template.category}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {template.description}
                    </p>
                  </div>
                  
                  {/* Selection Button */}
                  <Button
                    variant={selectedTemplate === template.id ? "default" : "outline"}
                    className="w-full mt-3"
                    size="sm"
                  >
                    {selectedTemplate === template.id ? 'Selected' : 'Select Template'}
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}