export interface AIProvider {
  id: string;
  name: string;
  models: AIModel[];
  apiKeyPlaceholder: string;
  description: string;
}

export interface AIModel {
  id: string;
  name: string;
  description: string;
  maxTokens: number;
  costPer1kTokens: number;
}

export interface GenerationSettings {
  provider: string;
  model: string;
  apiKey: string;
  systemInstructions: string;
  userRequest: string;
  maxTokens: number;
  temperature: number;
  topP: number;
}

export interface EnhancedGenerationForm extends GenerationForm {
  aiSettings: GenerationSettings;
}