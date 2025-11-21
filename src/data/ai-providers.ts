import { AIProvider } from '@/types/ai';

export const AI_PROVIDERS: AIProvider[] = [
  {
    id: 'openai',
    name: 'OpenAI',
    description: 'GPT models from OpenAI',
    apiKeyPlaceholder: 'sk-...',
    models: [
      {
        id: 'gpt-4o',
        name: 'GPT-4o',
        description: 'Most capable model, best for complex eBooks',
        maxTokens: 128000,
        costPer1kTokens: 0.005
      },
      {
        id: 'gpt-4o-mini',
        name: 'GPT-4o Mini',
        description: 'Faster and more affordable',
        maxTokens: 128000,
        costPer1kTokens: 0.00015
      },
      {
        id: 'gpt-3.5-turbo',
        name: 'GPT-3.5 Turbo',
        description: 'Fast and cost-effective',
        maxTokens: 16385,
        costPer1kTokens: 0.0005
      }
    ]
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    description: 'Claude models from Anthropic',
    apiKeyPlaceholder: 'sk-ant-...',
    models: [
      {
        id: 'claude-3-5-sonnet-20241022',
        name: 'Claude 3.5 Sonnet',
        description: 'Best balance of intelligence and speed',
        maxTokens: 200000,
        costPer1kTokens: 0.003
      },
      {
        id: 'claude-3-opus-20240229',
        name: 'Claude 3 Opus',
        description: 'Most powerful model for complex tasks',
        maxTokens: 200000,
        costPer1kTokens: 0.015
      },
      {
        id: 'claude-3-haiku-20240307',
        name: 'Claude 3 Haiku',
        description: 'Fastest and most affordable',
        maxTokens: 200000,
        costPer1kTokens: 0.00025
      }
    ]
  },
  {
    id: 'google',
    name: 'Google AI',
    description: 'Gemini models from Google',
    apiKeyPlaceholder: 'AIza...',
    models: [
      {
        id: 'gemini-1.5-pro',
        name: 'Gemini 1.5 Pro',
        description: 'Advanced reasoning and long context',
        maxTokens: 2000000,
        costPer1kTokens: 0.00125
      },
      {
        id: 'gemini-1.5-flash',
        name: 'Gemini 1.5 Flash',
        description: 'Fast and efficient',
        maxTokens: 1000000,
        costPer1kTokens: 0.000075
      }
    ]
  }
];

export const DEFAULT_SYSTEM_INSTRUCTIONS = `You are an expert eBook writer and content creator. Your task is to generate high-quality, engaging, and well-structured eBook content based on the user's requirements.

Guidelines:
- Create comprehensive, valuable content that provides real insights
- Use clear, engaging writing style appropriate for the target audience
- Structure content with proper headings, subheadings, and paragraphs
- Include practical examples, tips, and actionable advice where relevant
- Ensure content is original, informative, and well-researched
- Maintain consistency in tone and style throughout
- Format content using HTML tags for proper structure (h1, h2, h3, p, ul, ol, strong, em)

Content Requirements:
- Generate complete chapters with substantial content
- Each chapter should be 1500-3000 words minimum
- Include introduction and conclusion sections
- Add relevant subheadings to break up content
- Provide practical value to readers`;

export const PROMPT_TEMPLATES = {
  business: {
    system: DEFAULT_SYSTEM_INSTRUCTIONS + `\n\nSpecialization: Business and entrepreneurship content. Focus on practical strategies, case studies, and actionable business advice.`,
    user: `Create a comprehensive business eBook about "{topic}" for {audience}. The tone should be {tone}. Include {chapters} chapters covering key aspects, strategies, and practical implementation steps.`
  },
  fiction: {
    system: DEFAULT_SYSTEM_INSTRUCTIONS + `\n\nSpecialization: Creative fiction writing. Focus on compelling narratives, character development, and engaging storytelling.`,
    user: `Write a {tone} fiction eBook about "{topic}" targeting {audience}. Create {chapters} chapters with engaging plot, well-developed characters, and compelling narrative arc.`
  },
  academic: {
    system: DEFAULT_SYSTEM_INSTRUCTIONS + `\n\nSpecialization: Academic and educational content. Focus on thorough research, citations, and scholarly approach.`,
    user: `Create an academic eBook on "{topic}" for {audience}. Use a {tone} approach with {chapters} chapters, including proper research, analysis, and educational value.`
  },
  technical: {
    system: DEFAULT_SYSTEM_INSTRUCTIONS + `\n\nSpecialization: Technical documentation and guides. Focus on clear instructions, examples, and practical implementation.`,
    user: `Create a technical eBook on "{topic}" for {audience}. Use a {tone} approach with {chapters} chapters including step-by-step guides, examples, and best practices.`
  }
};