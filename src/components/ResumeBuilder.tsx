import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { PersonalInfoForm } from './forms/PersonalInfoForm';
import { ExperienceForm } from './forms/ExperienceForm';
import { EducationForm } from './forms/EducationForm';
import { SkillsForm } from './forms/SkillsForm';
import { ProjectsForm } from './forms/ProjectsForm';
import { CertificationsForm } from './forms/CertificationsForm';
import { MultiTemplatePreview } from './MultiTemplatePreview';
import { TemplateSelection } from './TemplateSelection';
import { ATSAnalytics } from './ATSAnalytics';
import { Resume } from '@/types/resume';
import { Download, FileText, Sparkles, BarChart3 } from 'lucide-react';
import { exportToPDF, exportToWord } from '@/lib/export';
import { useToast } from '@/hooks/use-toast';

const defaultResume: Resume = {
  id: '',
  name: 'My Resume',
  template: 'professional',
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export function ResumeBuilder() {
  const [resume, setResume] = useState<Resume>(defaultResume);
  const [activeTab, setActiveTab] = useState('personal');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const updateResume = (field: keyof Resume, value: any) => {
    setResume(prev => ({
      ...prev,
      [field]: value,
      updatedAt: new Date().toISOString(),
    }));
  };

  const calculateCompleteness = () => {
    const checks = [
      resume.personalInfo.firstName && resume.personalInfo.lastName,
      resume.personalInfo.email && resume.personalInfo.phone,
      resume.summary.length > 50,
      resume.experience.length > 0,
      resume.education.length > 0,
      resume.skills.length > 0,
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  };

  const handleExportPDF = async () => {
    try {
      await exportToPDF(resume);
      toast({
        title: "Success",
        description: "Resume exported to PDF successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to export PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleExportWord = async () => {
    try {
      await exportToWord(resume);
      toast({
        title: "Success",
        description: "Resume exported to Word document successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to export Word document. Please try again.",
        variant: "destructive",
      });
    }
  };

  const completeness = calculateCompleteness();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-resume-light">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                Pro Resume Builder
              </h1>
              <p className="text-muted-foreground mt-2">
                Create professional resumes with AI assistance and ATS optimization
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={handleExportWord} className="gap-2">
                <FileText size={16} />
                Export Word
              </Button>
              <Button onClick={handleExportPDF} className="gap-2 bg-gradient-to-r from-primary to-primary-glow">
                <Download size={16} />
                Export PDF
              </Button>
            </div>
          </div>

          {/* Progress */}
          <Card className="bg-gradient-to-r from-card via-card to-accent/20 border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Resume Completeness</span>
                <Badge variant={completeness >= 80 ? "default" : "secondary"}>
                  {completeness}%
                </Badge>
              </div>
              <Progress value={completeness} className="h-2" />
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Forms */}
          <div className="xl:col-span-2">
            <Card className="shadow-lg border-0 bg-gradient-to-br from-card to-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="text-primary" size={20} />
                  Build Your Resume
                </CardTitle>
                <CardDescription>
                  Fill in your information and let AI help optimize your content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-7 mb-6">
                    <TabsTrigger value="templates">Templates</TabsTrigger>
                    <TabsTrigger value="personal">Personal</TabsTrigger>
                    <TabsTrigger value="experience">Experience</TabsTrigger>
                    <TabsTrigger value="education">Education</TabsTrigger>
                    <TabsTrigger value="skills">Skills</TabsTrigger>
                    <TabsTrigger value="projects">Projects</TabsTrigger>
                    <TabsTrigger value="analytics">
                      <BarChart3 size={16} className="mr-1" />
                      ATS
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="templates">
                    <TemplateSelection
                      selectedTemplate={resume.template}
                      onTemplateSelect={(templateId) => updateResume('template', templateId)}
                    />
                  </TabsContent>

                  <TabsContent value="personal">
                    <PersonalInfoForm
                      data={resume.personalInfo}
                      summary={resume.summary}
                      onChange={(field, value) => {
                        if (field === 'summary') {
                          updateResume('summary', value);
                        } else {
                          updateResume('personalInfo', { ...resume.personalInfo, [field]: value });
                        }
                      }}
                    />
                  </TabsContent>

                  <TabsContent value="experience">
                    <ExperienceForm
                      data={resume.experience}
                      onChange={(value) => updateResume('experience', value)}
                    />
                  </TabsContent>

                  <TabsContent value="education">
                    <EducationForm
                      data={resume.education}
                      onChange={(value) => updateResume('education', value)}
                    />
                  </TabsContent>

                  <TabsContent value="skills">
                    <SkillsForm
                      data={resume.skills}
                      onChange={(value) => updateResume('skills', value)}
                    />
                  </TabsContent>

                  <TabsContent value="projects">
                    <ProjectsForm
                      data={resume.projects}
                      onChange={(value) => updateResume('projects', value)}
                    />
                  </TabsContent>

                  <TabsContent value="analytics">
                    <ATSAnalytics resume={resume} />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Preview */}
          <div className="xl:col-span-1">
            <Card className="h-fit sticky top-6 shadow-lg border-0 bg-gradient-to-br from-card to-resume-light/50">
              <CardHeader>
                <CardTitle className="text-center">Resume Preview</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="bg-gray-50 p-4">
                  <MultiTemplatePreview resume={resume} />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}