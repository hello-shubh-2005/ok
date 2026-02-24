export const resumePrompts = {
  // ATS analysis prompt
  atsAnalysisPrompt: (resume) => `Analyze resume for ATS compatibility:
Resume: ${resume}

Check for:
1. Keyword optimization
2. Format and structure
3. Quantifiable metrics
4. Industry relevance
5. Clarity and readability

Score 0-100 and provide specific improvements`,

  // Enhancement suggestions prompt
  enhancementPrompt: (section, content) => `Enhance this ${section} section:
Current: ${content}

Provide:
1. Stronger action verbs
2. Better metrics/results
3. Industry keywords
4. Achievement-focused language
5. Improved formatting`,

  // Gap analysis prompt
  gapAnalysisPrompt: (resume, jobDescription) => `Compare resume with job description:
Resume: ${resume}
Job Description: ${jobDescription}

Identify:
1. Matching skills
2. Missing skills
3. Keywords to add
4. Sections to enhance
5. Prioritized improvements`,
};

export default resumePrompts;