import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { EditorState, Page, HistoryState, TextFormatting, PageElement } from '@/types/editor';
import { GeneratedEBook } from '@/types/generated-content';

interface EditorContextType {
  state: EditorState;
  updateContent: (content: string) => void;
  addPage: () => void;
  deletePage: (pageId: string) => void;
  setCurrentPage: (pageIndex: number) => void;
  updatePageStyles: (pageId: string, styles: Partial<Page['styles']>) => void;
  addElement: (element: PageElement) => void;
  updateElement: (elementId: string, updates: Partial<PageElement>) => void;
  deleteElement: (elementId: string) => void;
  selectElement: (elementId: string | null) => void;
  applyFormatting: (formatting: Partial<TextFormatting>) => void;
  undo: () => void;
  redo: () => void;
  togglePreview: () => void;
  saveState: () => void;
  loadState: (state: EditorState) => void;
  setGeneratedEBook: (eBook: GeneratedEBook | null) => void;
  updateGeneratedChapter: (chapterNumber: number, content: string, wordCount: number) => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

type EditorAction =
  | { type: 'UPDATE_CONTENT'; payload: string }
  | { type: 'ADD_PAGE' }
  | { type: 'DELETE_PAGE'; payload: string }
  | { type: 'SET_CURRENT_PAGE'; payload: number }
  | { type: 'UPDATE_PAGE_STYLES'; payload: { pageId: string; styles: Partial<Page['styles']> } }
  | { type: 'ADD_ELEMENT'; payload: PageElement }
  | { type: 'UPDATE_ELEMENT'; payload: { elementId: string; updates: Partial<PageElement> } }
  | { type: 'DELETE_ELEMENT'; payload: string }
  | { type: 'SELECT_ELEMENT'; payload: string | null }
  | { type: 'APPLY_FORMATTING'; payload: Partial<TextFormatting> }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'TOGGLE_PREVIEW' }
  | { type: 'SAVE_STATE' }
  | { type: 'LOAD_STATE'; payload: EditorState }
  | { type: 'SET_GENERATED_EBOOK'; payload: GeneratedEBook | null }
  | { type: 'UPDATE_GENERATED_CHAPTER'; payload: { chapterNumber: number; content: string; wordCount: number } };

const initialState: EditorState = {
  content: '',
  currentPage: 0,
  pages: [
    {
      id: 'page-1',
      content: '<h1>Chapter 1</h1><p>Start writing your eBook here...</p>',
      styles: {
        backgroundColor: '#ffffff',
        fontFamily: 'Inter',
        fontSize: 16,
        lineHeight: 1.6,
        textColor: '#000000',
        margins: { top: 40, right: 40, bottom: 40, left: 40 },
        template: 'single-column'
      },
      elements: []
    }
  ],
  selectedElement: null,
  history: [],
  historyIndex: -1,
  isPreviewMode: false,
  generatedEBook: null
};

function editorReducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case 'UPDATE_CONTENT': {
      const newPages = [...state.pages];
      newPages[state.currentPage] = {
        ...newPages[state.currentPage],
        content: action.payload
      };
      return { ...state, pages: newPages };
    }
    
    case 'ADD_PAGE': {
      const newPage: Page = {
        id: `page-${Date.now()}`,
        content: '<h1>New Chapter</h1><p>Start writing...</p>',
        styles: { ...state.pages[state.currentPage].styles },
        elements: []
      };
      return {
        ...state,
        pages: [...state.pages, newPage],
        currentPage: state.pages.length
      };
    }
    
    case 'DELETE_PAGE': {
      if (state.pages.length <= 1) return state;
      const newPages = state.pages.filter(page => page.id !== action.payload);
      const newCurrentPage = Math.min(state.currentPage, newPages.length - 1);
      return {
        ...state,
        pages: newPages,
        currentPage: newCurrentPage
      };
    }
    
    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: action.payload };
    
    case 'UPDATE_PAGE_STYLES': {
      const newPages = state.pages.map(page =>
        page.id === action.payload.pageId
          ? { ...page, styles: { ...page.styles, ...action.payload.styles } }
          : page
      );
      return { ...state, pages: newPages };
    }
    
    case 'ADD_ELEMENT': {
      const newPages = [...state.pages];
      newPages[state.currentPage] = {
        ...newPages[state.currentPage],
        elements: [...newPages[state.currentPage].elements, action.payload]
      };
      return { ...state, pages: newPages };
    }
    
    case 'UPDATE_ELEMENT': {
      const newPages = [...state.pages];
      newPages[state.currentPage] = {
        ...newPages[state.currentPage],
        elements: newPages[state.currentPage].elements.map(element =>
          element.id === action.payload.elementId
            ? { ...element, ...action.payload.updates }
            : element
        )
      };
      return { ...state, pages: newPages };
    }
    
    case 'DELETE_ELEMENT': {
      const newPages = [...state.pages];
      newPages[state.currentPage] = {
        ...newPages[state.currentPage],
        elements: newPages[state.currentPage].elements.filter(
          element => element.id !== action.payload
        )
      };
      return { ...state, pages: newPages, selectedElement: null };
    }
    
    case 'SELECT_ELEMENT':
      return { ...state, selectedElement: action.payload };
    
    case 'TOGGLE_PREVIEW':
      return { ...state, isPreviewMode: !state.isPreviewMode };
    
    case 'UNDO': {
      if (state.historyIndex > 0) {
        const previousState = state.history[state.historyIndex - 1];
        return {
          ...state,
          content: previousState.content,
          historyIndex: state.historyIndex - 1
        };
      }
      return state;
    }
    
    case 'REDO': {
      if (state.historyIndex < state.history.length - 1) {
        const nextState = state.history[state.historyIndex + 1];
        return {
          ...state,
          content: nextState.content,
          historyIndex: state.historyIndex + 1
        };
      }
      return state;
    }
    
    case 'SAVE_STATE': {
      const newHistory: HistoryState = {
        content: state.content,
        timestamp: Date.now(),
        action: 'manual_save'
      };
      return {
        ...state,
        history: [...state.history.slice(0, state.historyIndex + 1), newHistory],
        historyIndex: state.historyIndex + 1
      };
    }
    
    case 'LOAD_STATE':
      return action.payload;
    
    case 'SET_GENERATED_EBOOK':
      return { ...state, generatedEBook: action.payload };
    
    case 'UPDATE_GENERATED_CHAPTER': {
      if (!state.generatedEBook) return state;
      
      const updatedChapters = state.generatedEBook.chapters.map(chapter => 
        chapter.number === action.payload.chapterNumber
          ? {
              ...chapter,
              content: action.payload.content,
              wordCount: action.payload.wordCount,
              status: 'completed' as const,
              generatedAt: new Date().toISOString()
            }
          : chapter
      );
      
      // Add chapter if it doesn't exist
      if (!updatedChapters.find(ch => ch.number === action.payload.chapterNumber)) {
        updatedChapters.push({
          id: `chapter-${action.payload.chapterNumber}`,
          number: action.payload.chapterNumber,
          title: state.generatedEBook.tableOfContents.find(toc => toc.number === action.payload.chapterNumber)?.title || `Chapter ${action.payload.chapterNumber}`,
          content: action.payload.content,
          wordCount: action.payload.wordCount,
          status: 'completed',
          generatedAt: new Date().toISOString()
        });
      }
      
      return {
        ...state,
        generatedEBook: {
          ...state.generatedEBook,
          chapters: updatedChapters
        }
      };
    }
    
    default:
      return state;
  }
}

export function EditorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(editorReducer, initialState);

  const contextValue: EditorContextType = {
    state,
    updateContent: (content: string) => dispatch({ type: 'UPDATE_CONTENT', payload: content }),
    addPage: () => dispatch({ type: 'ADD_PAGE' }),
    deletePage: (pageId: string) => dispatch({ type: 'DELETE_PAGE', payload: pageId }),
    setCurrentPage: (pageIndex: number) => dispatch({ type: 'SET_CURRENT_PAGE', payload: pageIndex }),
    updatePageStyles: (pageId: string, styles: Partial<Page['styles']>) =>
      dispatch({ type: 'UPDATE_PAGE_STYLES', payload: { pageId, styles } }),
    addElement: (element: PageElement) => dispatch({ type: 'ADD_ELEMENT', payload: element }),
    updateElement: (elementId: string, updates: Partial<PageElement>) =>
      dispatch({ type: 'UPDATE_ELEMENT', payload: { elementId, updates } }),
    deleteElement: (elementId: string) => dispatch({ type: 'DELETE_ELEMENT', payload: elementId }),
    selectElement: (elementId: string | null) => dispatch({ type: 'SELECT_ELEMENT', payload: elementId }),
    applyFormatting: (formatting: Partial<TextFormatting>) =>
      dispatch({ type: 'APPLY_FORMATTING', payload: formatting }),
    undo: () => dispatch({ type: 'UNDO' }),
    redo: () => dispatch({ type: 'REDO' }),
    togglePreview: () => dispatch({ type: 'TOGGLE_PREVIEW' }),
    saveState: () => dispatch({ type: 'SAVE_STATE' }),
    loadState: (state: EditorState) => dispatch({ type: 'LOAD_STATE', payload: state }),
    setGeneratedEBook: (eBook: GeneratedEBook | null) => dispatch({ type: 'SET_GENERATED_EBOOK', payload: eBook }),
    updateGeneratedChapter: (chapterNumber: number, content: string, wordCount: number) => 
      dispatch({ type: 'UPDATE_GENERATED_CHAPTER', payload: { chapterNumber, content, wordCount } })
  };

  return (
    <EditorContext.Provider value={contextValue}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditor() {
  const context = useContext(EditorContext);
  if (context === undefined) {
    throw new Error('useEditor must be used within an EditorProvider');
  }
  return context;
}