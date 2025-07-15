import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { PersonalInfo } from '@/types/resume';
import { Sparkles, User, Mail, Phone, MapPin, Globe, Github, Linkedin } from 'lucide-react';
import { generateResumeContent } from '@/lib/gemini';
import { useToast } from '@/hooks/use-toast';

interface PersonalInfoFormProps {
  data: PersonalInfo;
  summary: string;
  onChange: (field: string, value: string) => void;
}

export function PersonalInfoForm({ data, summary, onChange }: PersonalInfoFormProps) {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = React.useState(false);

  const handleAIGenerate = async () => {
    if (!data.firstName || !data.lastName) {
      toast({
        title: "Missing Information",
        description: "Please enter your name first to generate a professional summary.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const context = {
        name: `${data.firstName} ${data.lastName}`,
        currentSummary: summary,
        role: "Generate a professional summary"
      };
      
      const generatedSummary = await generateResumeContent('professional summary', context);
      onChange('summary', generatedSummary);
      
      toast({
        title: "Success",
        description: "Professional summary generated successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate summary. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Personal Information */}
      <Card className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="text-primary" size={20} />
            Personal Information
          </CardTitle>
          <CardDescription>
            Enter your basic contact information
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName">First Name *</Label>
            <Input
              id="firstName"
              value={data.firstName}
              onChange={(e) => onChange('firstName', e.target.value)}
              placeholder="John"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="lastName">Last Name *</Label>
            <Input
              id="lastName"
              value={data.lastName}
              onChange={(e) => onChange('lastName', e.target.value)}
              placeholder="Doe"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="email" className="flex items-center gap-1">
              <Mail size={14} />
              Email *
            </Label>
            <Input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => onChange('email', e.target.value)}
              placeholder="john.doe@email.com"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="phone" className="flex items-center gap-1">
              <Phone size={14} />
              Phone *
            </Label>
            <Input
              id="phone"
              value={data.phone}
              onChange={(e) => onChange('phone', e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="mt-1"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="address" className="flex items-center gap-1">
              <MapPin size={14} />
              Address
            </Label>
            <Input
              id="address"
              value={data.address}
              onChange={(e) => onChange('address', e.target.value)}
              placeholder="123 Main Street"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              value={data.city}
              onChange={(e) => onChange('city', e.target.value)}
              placeholder="New York"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="state">State</Label>
            <Input
              id="state"
              value={data.state}
              onChange={(e) => onChange('state', e.target.value)}
              placeholder="NY"
              className="mt-1"
            />
          </div>
        </CardContent>
      </Card>

      {/* Professional Links */}
      <Card className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="text-primary" size={20} />
            Professional Links
          </CardTitle>
          <CardDescription>
            Add your professional online presence
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="linkedin" className="flex items-center gap-1">
              <Linkedin size={14} />
              LinkedIn Profile
            </Label>
            <Input
              id="linkedin"
              value={data.linkedin || ''}
              onChange={(e) => onChange('linkedin', e.target.value)}
              placeholder="https://linkedin.com/in/johndoe"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="website" className="flex items-center gap-1">
              <Globe size={14} />
              Personal Website
            </Label>
            <Input
              id="website"
              value={data.website || ''}
              onChange={(e) => onChange('website', e.target.value)}
              placeholder="https://johndoe.com"
              className="mt-1"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="github" className="flex items-center gap-1">
              <Github size={14} />
              GitHub Profile
            </Label>
            <Input
              id="github"
              value={data.github || ''}
              onChange={(e) => onChange('github', e.target.value)}
              placeholder="https://github.com/johndoe"
              className="mt-1"
            />
          </div>
        </CardContent>
      </Card>

      {/* Professional Summary */}
      <Card className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="text-primary" size={20} />
              Professional Summary
            </div>
            <Button
              onClick={handleAIGenerate}
              disabled={isGenerating}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <Sparkles size={14} />
              {isGenerating ? 'Generating...' : 'AI Generate'}
            </Button>
          </CardTitle>
          <CardDescription>
            Write a compelling summary that highlights your key qualifications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            value={summary}
            onChange={(e) => onChange('summary', e.target.value)}
            placeholder="Write a brief professional summary highlighting your experience, skills, and career objectives..."
            className="min-h-[120px] resize-none"
          />
          <p className="text-sm text-muted-foreground mt-2">
            Tip: Keep it concise (3-4 sentences) and include relevant keywords for your industry.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}