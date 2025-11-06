import { GoogleGenAI, Type } from "@google/genai";
import { ATSReport } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeResume(resumeText: string): Promise<ATSReport> {
  const prompt = `
You are an expert ATS (Applicant Tracking System) evaluator used by top tech companies to screen resumes for software engineering roles.

Your job is to analyze a candidate’s resume and provide an objective ATS evaluation.

Follow these rules carefully:
- Analyze resume structure, formatting, skills, keywords, and overall readability.
- Detect missing skills or keywords based on typical job descriptions for a mid-level software engineer.
- Provide a score from 0-100 reflecting how well the resume would pass an automated ATS screening.
- Do not give random or biased results.
- Always respond in valid JSON format only, with no extra text or markdown formatting.

### Expected Output Format:
{
  "score": 0-100,
  "missing_keywords": ["keyword1", "keyword2", "keyword3"],
  "strengths": "Short summary of strong points.",
  "weaknesses": "Short summary of what can be improved.",
  "feedback": "1-line recommendation to improve the resume."
}

Now analyze the following resume and respond strictly in JSON format only.

Resume Text:
""" 
${resumeText}
"""
`;

  try {
    // Fix: Added a responseSchema to ensure the API returns a valid JSON object with the expected structure.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                score: {type: Type.NUMBER, description: "The ATS score from 0 to 100."},
                missing_keywords: {
                    type: Type.ARRAY,
                    items: {type: Type.STRING},
                    description: "A list of important keywords missing from the resume."
                },
                strengths: {type: Type.STRING, description: "A summary of the resume's strong points."},
                weaknesses: {type: Type.STRING, description: "A summary of areas for improvement in the resume."},
                feedback: {type: Type.STRING, description: "A concise, one-line recommendation for improvement."}
            },
            required: ["score", "missing_keywords", "strengths", "weaknesses", "feedback"]
        }
      }
    });
    
    const text = response.text.trim();
    const parsedJson = JSON.parse(text);
    return parsedJson as ATSReport;
  } catch (error) {
    console.error("Error analyzing resume:", error);
    if (error instanceof SyntaxError) {
      throw new Error("Failed to parse the analysis report. The API might have returned an invalid format.");
    }
    throw new Error("An error occurred while communicating with the AI. Please try again.");
  }
}
