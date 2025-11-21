export interface EBookTemplate {
  id: string;
  name: string;
  description: string;
  category: 'business' | 'fiction' | 'academic' | 'creative' | 'technical';
  preview: string;
  styles: {
    fontFamily: string;
    titleFont: string;
    fontSize: number;
    lineHeight: number;
    textColor: string;
    backgroundColor: string;
    margins: { top: number; right: number; bottom: number; left: number };
    headingStyles: {
      h1: { fontSize: number; fontWeight: string; marginBottom: number };
      h2: { fontSize: number; fontWeight: string; marginBottom: number };
      h3: { fontSize: number; fontWeight: string; marginBottom: number };
    };
    paragraphSpacing: number;
    chapterSpacing: number;
  };
  layout: {
    template: 'single-column' | '2-column' | 'magazine-style';
    pageBreaks: boolean;
    dropCaps: boolean;
    headerFooter: boolean;
  };
}

export interface GenerationForm {
  topic: string;
  audience: string;
  tone: 'professional' | 'casual' | 'academic' | 'creative' | 'technical' | 'friendly';
  length: 'short' | 'medium' | 'long';
  chapters: number;
  includeImages: boolean;
  language: string;
}

export interface HumanizeOptions {
  improveReadability: boolean;
  enhanceFlow: boolean;
  addTransitions: boolean;
  improveClarity: boolean;
  makeConversational: boolean;
}