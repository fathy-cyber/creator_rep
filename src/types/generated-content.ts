export interface GeneratedEBook {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  outline: string;
  tableOfContents: ChapterOutline[];
  introduction: string;
  chapters: GeneratedChapter[];
  generationSettings: {
    topic: string;
    audience: string;
    tone: string;
    totalChapters: number;
    aiProvider: string;
    aiModel: string;
  };
  createdAt: string;
  status: 'generating' | 'completed' | 'error';
}

export interface ChapterOutline {
  id: string;
  number: number;
  title: string;
  description: string;
  estimatedLength: string;
  keyPoints: string[];
}

export interface GeneratedChapter {
  id: string;
  number: number;
  title: string;
  content: string;
  wordCount: number;
  status: 'pending' | 'generating' | 'completed' | 'error';
  generatedAt?: string;
}