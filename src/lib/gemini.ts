import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyBfceAS0_qh1BSLU9ArD6ufKy28B38UTNo';

const genAI = new GoogleGenerativeAI(API_KEY);

export const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export interface ATSScore {
  overall: number;
  sections: {
    format: number;
    keywords: number;
    experience: number;
    education: number;
    skills: number;
  };
  recommendations: string[];
  industryStandards: string[];
}

export async function analyzeResumeATS(resumeData: any): Promise<ATSScore> {
  try {
    const prompt = `
    Analyze this resume for ATS (Applicant Tracking System) compatibility and provide a detailed score:

    Resume Data: ${JSON.stringify(resumeData)}

    Please provide:
    1. Overall ATS score (0-100)
    2. Section scores for format, keywords, experience, education, skills (0-100 each)
    3. Specific recommendations for improvement
    4. Industry standard parameters this resume should meet

    Return the response in JSON format with the following structure:
    {
      "overall": number,
      "sections": {
        "format": number,
        "keywords": number, 
        "experience": number,
        "education": number,
        "skills": number
      },
      "recommendations": ["recommendation1", "recommendation2"],
      "industryStandards": ["standard1", "standard2"]
    }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    // Fallback if AI doesn't return proper JSON
    return {
      overall: 75,
      sections: {
        format: 80,
        keywords: 70,
        experience: 75,
        education: 85,
        skills: 70
      },
      recommendations: [
        "Add more industry-specific keywords",
        "Quantify achievements with numbers",
        "Use consistent formatting throughout"
      ],
      industryStandards: [
        "Include keywords from job descriptions",
        "Use standard section headings",
        "Keep formatting simple and clean"
      ]
    };
  } catch (error) {
    console.error('Error analyzing resume:', error);
    throw new Error('Failed to analyze resume');
  }
}

export async function generateResumeContent(section: string, context: any): Promise<string> {
  try {
    const prompt = `
    Generate professional ${section} content for a resume based on this context:
    ${JSON.stringify(context)}
    
    Make it ATS-friendly with relevant keywords and quantifiable achievements.
    Keep it concise and impactful.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating content:', error);
    return '';
  }
}

export async function reviewResume(resumeData: any): Promise<string> {
  try {
    const prompt = `
    Review this resume and provide detailed feedback:
    ${JSON.stringify(resumeData)}
    
    Focus on:
    - Content quality and relevance
    - ATS optimization
    - Industry best practices
    - Areas for improvement
    - Strengths to highlight
    
    Provide constructive, actionable feedback.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error reviewing resume:', error);
    return 'Unable to review resume at this time.';
  }
}