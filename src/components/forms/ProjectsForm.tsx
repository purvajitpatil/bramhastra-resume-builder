import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Project } from '@/types/resume';
import { Plus, Trash2, Code, Calendar, ExternalLink, Github } from 'lucide-react';

interface ProjectsFormProps {
  data: Project[];
  onChange: (data: Project[]) => void;
}

export function ProjectsForm({ data, onChange }: ProjectsFormProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: '',
      description: '',
      technologies: [],
      url: '',
      github: '',
      startDate: '',
      endDate: '',
    };
    onChange([...data, newProject]);
    setExpandedIndex(data.length);
  };

  const updateProject = (index: number, field: keyof Project, value: any) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeProject = (index: number) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
    if (expandedIndex === index) {
      setExpandedIndex(null);
    }
  };

  const addTechnology = (projectIndex: number, tech: string) => {
    if (!tech.trim()) return;
    const updated = [...data];
    updated[projectIndex].technologies = [...updated[projectIndex].technologies, tech.trim()];
    onChange(updated);
  };

  const removeTechnology = (projectIndex: number, techIndex: number) => {
    const updated = [...data];
    updated[projectIndex].technologies = updated[projectIndex].technologies.filter((_, i) => i !== techIndex);
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Code className="text-primary" size={20} />
            Projects
          </h3>
          <p className="text-muted-foreground text-sm">
            Showcase your notable projects and contributions
          </p>
        </div>
        <Button onClick={addProject} className="gap-2">
          <Plus size={16} />
          Add Project
        </Button>
      </div>

      {data.length === 0 ? (
        <Card className="border-dashed border-2 border-muted">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Code className="text-muted-foreground mb-4" size={48} />
            <h3 className="text-lg font-medium mb-2">No projects added yet</h3>
            <p className="text-muted-foreground text-center mb-4">
              Add your personal or professional projects
            </p>
            <Button onClick={addProject} className="gap-2">
              <Plus size={16} />
              Add Your First Project
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {data.map((project, index) => (
            <Card key={project.id} className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
              <CardHeader
                className="cursor-pointer"
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      {project.name || 'New Project'}
                      {project.url && <ExternalLink size={16} className="text-muted-foreground" />}
                      {project.github && <Github size={16} className="text-muted-foreground" />}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <Calendar size={14} />
                      {project.startDate} - {project.endDate || 'Ongoing'}
                    </CardDescription>
                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {project.technologies.slice(0, 3).map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.technologies.length - 3} more
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeProject(index);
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
                      <Label htmlFor={`projectName-${index}`}>Project Name *</Label>
                      <Input
                        id={`projectName-${index}`}
                        value={project.name}
                        onChange={(e) => updateProject(index, 'name', e.target.value)}
                        placeholder="E-commerce Platform"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`projectUrl-${index}`}>Live URL</Label>
                      <Input
                        id={`projectUrl-${index}`}
                        value={project.url}
                        onChange={(e) => updateProject(index, 'url', e.target.value)}
                        placeholder="https://myproject.com"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`projectGithub-${index}`}>GitHub Repository</Label>
                      <Input
                        id={`projectGithub-${index}`}
                        value={project.github}
                        onChange={(e) => updateProject(index, 'github', e.target.value)}
                        placeholder="https://github.com/user/project"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`projectTech-${index}`}>Add Technology</Label>
                      <Input
                        id={`projectTech-${index}`}
                        placeholder="React, Node.js, MongoDB..."
                        className="mt-1"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addTechnology(index, e.currentTarget.value);
                            e.currentTarget.value = '';
                          }
                        }}
                      />
                    </div>
                    <div>
                      <Label htmlFor={`startDate-${index}`}>Start Date</Label>
                      <Input
                        id={`startDate-${index}`}
                        type="month"
                        value={project.startDate}
                        onChange={(e) => updateProject(index, 'startDate', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`endDate-${index}`}>End Date</Label>
                      <Input
                        id={`endDate-${index}`}
                        type="month"
                        value={project.endDate}
                        onChange={(e) => updateProject(index, 'endDate', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                  </div>

                  {project.technologies.length > 0 && (
                    <div className="mb-4">
                      <Label>Technologies Used</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge
                            key={techIndex}
                            variant="secondary"
                            className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                            onClick={() => removeTechnology(index, techIndex)}
                          >
                            {tech} ✕
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <Label htmlFor={`projectDescription-${index}`}>Project Description</Label>
                    <Textarea
                      id={`projectDescription-${index}`}
                      value={project.description}
                      onChange={(e) => updateProject(index, 'description', e.target.value)}
                      placeholder="Describe the project, your role, and key features..."
                      className="min-h-[100px] resize-none mt-1"
                    />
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