import { GeneratedEBook } from './generated-content';

export interface EditorState {
  content: string;
  currentPage: number;
  pages: Page[];
  selectedElement: string | null;
  history: HistoryState[];
  historyIndex: number;
  isPreviewMode: boolean;
  generatedEBook: GeneratedEBook | null;
}

export interface Page {
  id: string;
  content: string;
  styles: PageStyles;
  elements: PageElement[];
}

export interface PageStyles {
  backgroundColor: string;
  backgroundGradient?: string;
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  textColor: string;
  margins: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  template: 'single-column' | '2-column' | 'magazine-style';
}

export interface PageElement {
  id: string;
  type: 'text' | 'image' | 'shape';
  position: { x: number; y: number };
  size: { width: number; height: number };
  content?: string;
  styles?: Record<string, any>;
  src?: string; // for images
  shapeType?: 'rectangle' | 'circle' | 'arrow' | 'line';
}

export interface HistoryState {
  content: string;
  timestamp: number;
  action: string;
}

export interface AIStyleSuggestion {
  name: string;
  description: string;
  colorPalette: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  fontPairing: {
    title: string;
    body: string;
  };
  layout: {
    margins: { top: number; right: number; bottom: number; left: number };
    lineHeight: number;
    paragraphSpacing: number;
  };
}

export interface TextFormatting {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strikethrough: boolean;
  fontSize: number;
  fontFamily: string;
  textColor: string;
  backgroundColor: string;
  alignment: 'left' | 'center' | 'right' | 'justify';
  headingLevel: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export interface ExportOptions {
  format: 'docx' | 'pdf' | 'epub' | 'html';
  includeStyles: boolean;
  pageSize: 'A4' | 'US Letter' | 'Kindle' | 'Custom';
  margins: { top: number; right: number; bottom: number; left: number };
}