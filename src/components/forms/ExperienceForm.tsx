import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Experience } from '@/types/resume';
import { Plus, Trash2, Briefcase, Sparkles, Calendar } from 'lucide-react';
import { generateResumeContent } from '@/lib/gemini';
import { useToast } from '@/hooks/use-toast';

interface ExperienceFormProps {
  data: Experience[];
  onChange: (data: Experience[]) => void;
}

export function ExperienceForm({ data, onChange }: ExperienceFormProps) {
  const { toast } = useToast();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [generatingIndex, setGeneratingIndex] = useState<number | null>(null);

  const addExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      jobTitle: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      achievements: [''],
    };
    onChange([...data, newExperience]);
    setExpandedIndex(data.length);
  };

  const updateExperience = (index: number, field: keyof Experience, value: any) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeExperience = (index: number) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
    if (expandedIndex === index) {
      setExpandedIndex(null);
    }
  };

  const addAchievement = (experienceIndex: number) => {
    const updated = [...data];
    updated[experienceIndex].achievements.push('');
    onChange(updated);
  };

  const updateAchievement = (experienceIndex: number, achievementIndex: number, value: string) => {
    const updated = [...data];
    updated[experienceIndex].achievements[achievementIndex] = value;
    onChange(updated);
  };

  const removeAchievement = (experienceIndex: number, achievementIndex: number) => {
    const updated = [...data];
    updated[experienceIndex].achievements = updated[experienceIndex].achievements.filter((_, i) => i !== achievementIndex);
    onChange(updated);
  };

  const generateAIContent = async (index: number) => {
    const experience = data[index];
    if (!experience.jobTitle || !experience.company) {
      toast({
        title: "Missing Information",
        description: "Please enter job title and company first.",
        variant: "destructive",
      });
      return;
    }

    setGeneratingIndex(index);
    try {
      const context = {
        jobTitle: experience.jobTitle,
        company: experience.company,
        description: experience.description,
      };
      
      const generatedContent = await generateResumeContent('job description and achievements', context);
      updateExperience(index, 'description', generatedContent);
      
      toast({
        title: "Success",
        description: "Job description generated successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setGeneratingIndex(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Briefcase className="text-primary" size={20} />
            Work Experience
          </h3>
          <p className="text-muted-foreground text-sm">
            Add your professional work experience
          </p>
        </div>
        <Button onClick={addExperience} className="gap-2">
          <Plus size={16} />
          Add Experience
        </Button>
      </div>

      {data.length === 0 ? (
        <Card className="border-dashed border-2 border-muted">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Briefcase className="text-muted-foreground mb-4" size={48} />
            <h3 className="text-lg font-medium mb-2">No experience added yet</h3>
            <p className="text-muted-foreground text-center mb-4">
              Start building your resume by adding your work experience
            </p>
            <Button onClick={addExperience} className="gap-2">
              <Plus size={16} />
              Add Your First Experience
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {data.map((experience, index) => (
            <Card key={experience.id} className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
              <CardHeader
                className="cursor-pointer"
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      {experience.jobTitle || 'New Position'} 
                      {experience.company && <span className="text-muted-foreground"> at {experience.company}</span>}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <Calendar size={14} />
                      {experience.startDate} - {experience.current ? 'Present' : experience.endDate || 'End Date'}
                      {experience.location && <Badge variant="outline">{experience.location}</Badge>}
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeExperience(index);
                    }}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </CardHeader>

              {expandedIndex === index && (
                <CardContent className="pt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label htmlFor={`jobTitle-${index}`}>Job Title *</Label>
                      <Input
                        id={`jobTitle-${index}`}
                        value={experience.jobTitle}
                        onChange={(e) => updateExperience(index, 'jobTitle', e.target.value)}
                        placeholder="Software Engineer"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`company-${index}`}>Company *</Label>
                      <Input
                        id={`company-${index}`}
                        value={experience.company}
                        onChange={(e) => updateExperience(index, 'company', e.target.value)}
                        placeholder="Tech Corp"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`location-${index}`}>Location</Label>
                      <Input
                        id={`location-${index}`}
                        value={experience.location}
                        onChange={(e) => updateExperience(index, 'location', e.target.value)}
                        placeholder="New York, NY"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`startDate-${index}`}>Start Date</Label>
                      <Input
                        id={`startDate-${index}`}
                        type="month"
                        value={experience.startDate}
                        onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`endDate-${index}`}>End Date</Label>
                      <Input
                        id={`endDate-${index}`}
                        type="month"
                        value={experience.endDate}
                        onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                        disabled={experience.current}
                        className="mt-1"
                      />
                    </div>
                    <div className="flex items-center space-x-2 mt-6">
                      <Checkbox
                        id={`current-${index}`}
                        checked={experience.current}
                        onCheckedChange={(checked) => {
                          updateExperience(index, 'current', checked);
                          if (checked) {
                            updateExperience(index, 'endDate', '');
                          }
                        }}
                      />
                      <Label htmlFor={`current-${index}`}>I currently work here</Label>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <Label htmlFor={`description-${index}`}>Job Description</Label>
                      <Button
                        onClick={() => generateAIContent(index)}
                        disabled={generatingIndex === index}
                        variant="outline"
                        size="sm"
                        className="gap-2"
                      >
                        <Sparkles size={14} />
                        {generatingIndex === index ? 'Generating...' : 'AI Generate'}
                      </Button>
                    </div>
                    <Textarea
                      id={`description-${index}`}
                      value={experience.description}
                      onChange={(e) => updateExperience(index, 'description', e.target.value)}
                      placeholder="Describe your role and responsibilities..."
                      className="min-h-[100px] resize-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label>Key Achievements</Label>
                      <Button
                        onClick={() => addAchievement(index)}
                        variant="outline"
                        size="sm"
                        className="gap-2"
                      >
                        <Plus size={14} />
                        Add Achievement
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {experience.achievements.map((achievement, achievementIndex) => (
                        <div key={achievementIndex} className="flex gap-2">
                          <Input
                            value={achievement}
                            onChange={(e) => updateAchievement(index, achievementIndex, e.target.value)}
                            placeholder="• Increased team productivity by 25%..."
                            className="flex-1"
                          />
                          {experience.achievements.length > 1 && (
                            <Button
                              onClick={() => removeAchievement(index, achievementIndex)}
                              variant="ghost"
                              size="sm"
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 size={16} />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}