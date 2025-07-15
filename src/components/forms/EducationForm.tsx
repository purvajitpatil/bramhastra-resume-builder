import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Education } from '@/types/resume';
import { Plus, Trash2, GraduationCap, Calendar } from 'lucide-react';

interface EducationFormProps {
  data: Education[];
  onChange: (data: Education[]) => void;
}

export function EducationForm({ data, onChange }: EducationFormProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      degree: '',
      school: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: '',
      honors: [],
    };
    onChange([...data, newEducation]);
    setExpandedIndex(data.length);
  };

  const updateEducation = (index: number, field: keyof Education, value: any) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeEducation = (index: number) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
    if (expandedIndex === index) {
      setExpandedIndex(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <GraduationCap className="text-primary" size={20} />
            Education
          </h3>
          <p className="text-muted-foreground text-sm">
            Add your educational background
          </p>
        </div>
        <Button onClick={addEducation} className="gap-2">
          <Plus size={16} />
          Add Education
        </Button>
      </div>

      {data.length === 0 ? (
        <Card className="border-dashed border-2 border-muted">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <GraduationCap className="text-muted-foreground mb-4" size={48} />
            <h3 className="text-lg font-medium mb-2">No education added yet</h3>
            <p className="text-muted-foreground text-center mb-4">
              Add your educational qualifications
            </p>
            <Button onClick={addEducation} className="gap-2">
              <Plus size={16} />
              Add Education
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {data.map((education, index) => (
            <Card key={education.id} className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
              <CardHeader
                className="cursor-pointer"
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      {education.degree || 'New Degree'} 
                      {education.school && <span className="text-muted-foreground"> at {education.school}</span>}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <Calendar size={14} />
                      {education.startDate} - {education.endDate || 'End Date'}
                      {education.gpa && <Badge variant="outline">GPA: {education.gpa}</Badge>}
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeEducation(index);
                    }}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </CardHeader>

              {expandedIndex === index && (
                <CardContent className="pt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor={`degree-${index}`}>Degree *</Label>
                      <Input
                        id={`degree-${index}`}
                        value={education.degree}
                        onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                        placeholder="Bachelor of Science in Computer Science"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`school-${index}`}>School *</Label>
                      <Input
                        id={`school-${index}`}
                        value={education.school}
                        onChange={(e) => updateEducation(index, 'school', e.target.value)}
                        placeholder="University of Technology"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`location-${index}`}>Location</Label>
                      <Input
                        id={`location-${index}`}
                        value={education.location}
                        onChange={(e) => updateEducation(index, 'location', e.target.value)}
                        placeholder="Boston, MA"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`gpa-${index}`}>GPA</Label>
                      <Input
                        id={`gpa-${index}`}
                        value={education.gpa}
                        onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                        placeholder="3.8/4.0"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`startDate-${index}`}>Start Date</Label>
                      <Input
                        id={`startDate-${index}`}
                        type="month"
                        value={education.startDate}
                        onChange={(e) => updateEducation(index, 'startDate', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`endDate-${index}`}>End Date</Label>
                      <Input
                        id={`endDate-${index}`}
                        type="month"
                        value={education.endDate}
                        onChange={(e) => updateEducation(index, 'endDate', e.target.value)}
                        className="mt-1"
                      />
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