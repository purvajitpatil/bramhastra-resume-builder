import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Resume } from '@/types/resume';
import { ATSScore, analyzeResumeATS, reviewResume } from '@/lib/gemini';
import { BarChart3, FileSearch, Sparkles, Target, AlertCircle, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ATSAnalyticsProps {
  resume: Resume;
}

const COLORS = ['hsl(var(--primary))', 'hsl(var(--success))', 'hsl(var(--warning))', 'hsl(var(--destructive))', 'hsl(var(--muted))'];

export function ATSAnalytics({ resume }: ATSAnalyticsProps) {
  const [atsScore, setAtsScore] = useState<ATSScore | null>(null);
  const [reviewText, setReviewText] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);
  const { toast } = useToast();

  const analyzeResume = async () => {
    setIsAnalyzing(true);
    try {
      const score = await analyzeResumeATS(resume);
      setAtsScore(score);
      toast({
        title: "Analysis Complete",
        description: "Your resume has been analyzed for ATS compatibility.",
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Unable to analyze resume. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateReview = async () => {
    setIsReviewing(true);
    try {
      const review = await reviewResume(resume);
      setReviewText(review);
      toast({
        title: "Review Complete",
        description: "AI review of your resume is ready.",
      });
    } catch (error) {
      toast({
        title: "Review Failed",
        description: "Unable to generate review. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsReviewing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return { variant: 'default' as const, text: 'Excellent' };
    if (score >= 60) return { variant: 'secondary' as const, text: 'Good' };
    return { variant: 'destructive' as const, text: 'Needs Work' };
  };

  const pieData = atsScore ? [
    { name: 'Format', value: atsScore.sections.format, color: COLORS[0] },
    { name: 'Keywords', value: atsScore.sections.keywords, color: COLORS[1] },
    { name: 'Experience', value: atsScore.sections.experience, color: COLORS[2] },
    { name: 'Education', value: atsScore.sections.education, color: COLORS[3] },
    { name: 'Skills', value: atsScore.sections.skills, color: COLORS[4] },
  ] : [];

  const barData = atsScore ? [
    { section: 'Format', score: atsScore.sections.format },
    { section: 'Keywords', score: atsScore.sections.keywords },
    { section: 'Experience', score: atsScore.sections.experience },
    { section: 'Education', score: atsScore.sections.education },
    { section: 'Skills', score: atsScore.sections.skills },
  ] : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <BarChart3 className="text-primary" size={20} />
            ATS Analytics & Review
          </h3>
          <p className="text-muted-foreground text-sm">
            Get AI-powered insights and ATS optimization scores
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={generateReview}
            disabled={isReviewing}
            variant="outline"
            className="gap-2"
          >
            <FileSearch size={16} />
            {isReviewing ? 'Reviewing...' : 'AI Review'}
          </Button>
          <Button
            onClick={analyzeResume}
            disabled={isAnalyzing}
            className="gap-2"
          >
            <Target size={16} />
            {isAnalyzing ? 'Analyzing...' : 'Analyze ATS Score'}
          </Button>
        </div>
      </div>

      {atsScore && (
        <>
          {/* Overall Score */}
          <Card className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Target className="text-primary" size={20} />
                  Overall ATS Score
                </span>
                <Badge {...getScoreBadge(atsScore.overall)}>
                  {getScoreBadge(atsScore.overall).text}
                </Badge>
              </CardTitle>
              <CardDescription>
                How well your resume performs with Applicant Tracking Systems
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <div className={`text-4xl font-bold ${getScoreColor(atsScore.overall)}`}>
                  {atsScore.overall}%
                </div>
                <p className="text-muted-foreground">ATS Compatibility Score</p>
              </div>
              <Progress value={atsScore.overall} className="h-3" />
            </CardContent>
          </Card>

          {/* Section Scores */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <Card className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
              <CardHeader>
                <CardTitle>Score Breakdown</CardTitle>
                <CardDescription>Performance by section</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, 'Score']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Bar Chart */}
            <Card className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
              <CardHeader>
                <CardTitle>Detailed Scores</CardTitle>
                <CardDescription>Section-wise performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={barData}>
                    <XAxis dataKey="section" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip formatter={(value) => [`${value}%`, 'Score']} />
                    <Bar dataKey="score" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <Card className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="text-primary" size={20} />
                AI Recommendations
              </CardTitle>
              <CardDescription>
                Specific suggestions to improve your ATS score
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {atsScore.recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-background rounded-lg border">
                    <AlertCircle className="text-warning mt-0.5 flex-shrink-0" size={16} />
                    <span className="text-sm">{recommendation}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Industry Standards */}
          <Card className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="text-success" size={20} />
                Industry Standards
              </CardTitle>
              <CardDescription>
                Key parameters your resume should meet
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {atsScore.industryStandards.map((standard, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-background rounded-lg border">
                    <CheckCircle className="text-success mt-0.5 flex-shrink-0" size={16} />
                    <span className="text-sm">{standard}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* AI Review */}
      {reviewText && (
        <Card className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSearch className="text-primary" size={20} />
              AI Resume Review
            </CardTitle>
            <CardDescription>
              Comprehensive analysis and feedback from AI
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none">
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {reviewText}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {!atsScore && !reviewText && (
        <Card className="border-dashed border-2 border-muted">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BarChart3 className="text-muted-foreground mb-4" size={48} />
            <h3 className="text-lg font-medium mb-2">No analysis yet</h3>
            <p className="text-muted-foreground text-center mb-4">
              Click "Analyze ATS Score" to get AI-powered insights about your resume
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}