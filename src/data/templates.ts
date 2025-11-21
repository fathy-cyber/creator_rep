import { EBookTemplate } from '@/types/templates';

export const EBOOK_TEMPLATES: EBookTemplate[] = [
  {
    id: 'business-professional',
    name: 'Business Professional',
    description: 'Clean, corporate style perfect for business books and guides',
    category: 'business',
    preview: 'Modern sans-serif with structured layout',
    styles: {
      fontFamily: 'Inter',
      titleFont: 'Inter',
      fontSize: 16,
      lineHeight: 1.6,
      textColor: '#1f2937',
      backgroundColor: '#ffffff',
      margins: { top: 60, right: 50, bottom: 60, left: 50 },
      headingStyles: {
        h1: { fontSize: 32, fontWeight: '700', marginBottom: 24 },
        h2: { fontSize: 24, fontWeight: '600', marginBottom: 20 },
        h3: { fontSize: 20, fontWeight: '500', marginBottom: 16 }
      },
      paragraphSpacing: 16,
      chapterSpacing: 40
    },
    layout: {
      template: 'single-column',
      pageBreaks: true,
      dropCaps: false,
      headerFooter: true
    }
  },
  {
    id: 'classic-novel',
    name: 'Classic Novel',
    description: 'Traditional serif typography ideal for fiction and storytelling',
    category: 'fiction',
    preview: 'Elegant serif fonts with generous spacing',
    styles: {
      fontFamily: 'Crimson Text',
      titleFont: 'Playfair Display',
      fontSize: 14,
      lineHeight: 1.8,
      textColor: '#374151',
      backgroundColor: '#fefefe',
      margins: { top: 70, right: 60, bottom: 70, left: 60 },
      headingStyles: {
        h1: { fontSize: 28, fontWeight: '600', marginBottom: 32 },
        h2: { fontSize: 22, fontWeight: '500', marginBottom: 24 },
        h3: { fontSize: 18, fontWeight: '500', marginBottom: 20 }
      },
      paragraphSpacing: 20,
      chapterSpacing: 50
    },
    layout: {
      template: 'single-column',
      pageBreaks: true,
      dropCaps: true,
      headerFooter: false
    }
  },
  {
    id: 'academic-research',
    name: 'Academic Research',
    description: 'Formal academic style with proper citations and structure',
    category: 'academic',
    preview: 'Traditional serif with academic formatting',
    styles: {
      fontFamily: 'EB Garamond',
      titleFont: 'EB Garamond',
      fontSize: 12,
      lineHeight: 2.0,
      textColor: '#111827',
      backgroundColor: '#ffffff',
      margins: { top: 80, right: 70, bottom: 80, left: 70 },
      headingStyles: {
        h1: { fontSize: 24, fontWeight: '600', marginBottom: 28 },
        h2: { fontSize: 20, fontWeight: '500', marginBottom: 24 },
        h3: { fontSize: 16, fontWeight: '500', marginBottom: 20 }
      },
      paragraphSpacing: 24,
      chapterSpacing: 60
    },
    layout: {
      template: 'single-column',
      pageBreaks: true,
      dropCaps: false,
      headerFooter: true
    }
  },
  {
    id: 'modern-creative',
    name: 'Modern Creative',
    description: 'Contemporary design for creative and artistic content',
    category: 'creative',
    preview: 'Bold typography with creative spacing',
    styles: {
      fontFamily: 'Poppins',
      titleFont: 'Montserrat',
      fontSize: 15,
      lineHeight: 1.7,
      textColor: '#1e293b',
      backgroundColor: '#fafafa',
      margins: { top: 50, right: 45, bottom: 50, left: 45 },
      headingStyles: {
        h1: { fontSize: 36, fontWeight: '700', marginBottom: 30 },
        h2: { fontSize: 26, fontWeight: '600', marginBottom: 22 },
        h3: { fontSize: 20, fontWeight: '500', marginBottom: 18 }
      },
      paragraphSpacing: 18,
      chapterSpacing: 45
    },
    layout: {
      template: 'single-column',
      pageBreaks: true,
      dropCaps: false,
      headerFooter: false
    }
  },
  {
    id: 'technical-manual',
    name: 'Technical Manual',
    description: 'Clear, structured format for technical documentation',
    category: 'technical',
    preview: 'Monospace accents with clean hierarchy',
    styles: {
      fontFamily: 'Source Sans Pro',
      titleFont: 'Source Sans Pro',
      fontSize: 14,
      lineHeight: 1.6,
      textColor: '#0f172a',
      backgroundColor: '#ffffff',
      margins: { top: 55, right: 50, bottom: 55, left: 50 },
      headingStyles: {
        h1: { fontSize: 30, fontWeight: '700', marginBottom: 26 },
        h2: { fontSize: 22, fontWeight: '600', marginBottom: 20 },
        h3: { fontSize: 18, fontWeight: '500', marginBottom: 16 }
      },
      paragraphSpacing: 14,
      chapterSpacing: 35
    },
    layout: {
      template: 'single-column',
      pageBreaks: true,
      dropCaps: false,
      headerFooter: true
    }
  },
  {
    id: 'magazine-style',
    name: 'Magazine Style',
    description: 'Dynamic two-column layout for engaging content',
    category: 'creative',
    preview: 'Two-column layout with modern typography',
    styles: {
      fontFamily: 'Open Sans',
      titleFont: 'Merriweather',
      fontSize: 13,
      lineHeight: 1.5,
      textColor: '#334155',
      backgroundColor: '#ffffff',
      margins: { top: 40, right: 35, bottom: 40, left: 35 },
      headingStyles: {
        h1: { fontSize: 34, fontWeight: '700', marginBottom: 28 },
        h2: { fontSize: 24, fontWeight: '600', marginBottom: 20 },
        h3: { fontSize: 18, fontWeight: '500', marginBottom: 16 }
      },
      paragraphSpacing: 12,
      chapterSpacing: 30
    },
    layout: {
      template: '2-column',
      pageBreaks: false,
      dropCaps: true,
      headerFooter: false
    }
  },
  {
    id: 'minimalist-clean',
    name: 'Minimalist Clean',
    description: 'Ultra-clean design with plenty of whitespace',
    category: 'business',
    preview: 'Minimal design with maximum readability',
    styles: {
      fontFamily: 'Lato',
      titleFont: 'Lato',
      fontSize: 16,
      lineHeight: 1.8,
      textColor: '#475569',
      backgroundColor: '#ffffff',
      margins: { top: 80, right: 70, bottom: 80, left: 70 },
      headingStyles: {
        h1: { fontSize: 28, fontWeight: '300', marginBottom: 40 },
        h2: { fontSize: 22, fontWeight: '400', marginBottom: 30 },
        h3: { fontSize: 18, fontWeight: '400', marginBottom: 24 }
      },
      paragraphSpacing: 24,
      chapterSpacing: 60
    },
    layout: {
      template: 'single-column',
      pageBreaks: true,
      dropCaps: false,
      headerFooter: false
    }
  },
  {
    id: 'vintage-classic',
    name: 'Vintage Classic',
    description: 'Timeless design inspired by classic literature',
    category: 'fiction',
    preview: 'Classic serif with vintage charm',
    styles: {
      fontFamily: 'Libre Baskerville',
      titleFont: 'Cormorant Garamond',
      fontSize: 13,
      lineHeight: 1.9,
      textColor: '#451a03',
      backgroundColor: '#fefdf8',
      margins: { top: 75, right: 65, bottom: 75, left: 65 },
      headingStyles: {
        h1: { fontSize: 26, fontWeight: '600', marginBottom: 35 },
        h2: { fontSize: 20, fontWeight: '500', marginBottom: 28 },
        h3: { fontSize: 16, fontWeight: '500', marginBottom: 22 }
      },
      paragraphSpacing: 22,
      chapterSpacing: 55
    },
    layout: {
      template: 'single-column',
      pageBreaks: true,
      dropCaps: true,
      headerFooter: false
    }
  }
];