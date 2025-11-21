import React, { useRef, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Plus, Upload, Square, Circle, ArrowRight, Minus as Line, Grid3X3, Trash2, ChevronLeft, ChevronRight, BookOpen, Eye } from 'lucide-react';
import { useEditor } from '@/contexts/EditorContext';
import { PageElement } from '@/types/editor';
export function EditableCanvas() {
  const {
    state,
    updateContent,
    addElement,
    updateElement,
    deleteElement,
    selectElement,
    setCurrentPage,
    addPage
  } = useEditor();
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({
    x: 0,
    y: 0
  });
  const [showGrid, setShowGrid] = useState(false);
  const currentPage = state.pages[state.currentPage];
  useEffect(() => {
    if (editorRef.current && currentPage) {
      console.log('EditableCanvas: Setting content for page', state.currentPage, 'Content:', currentPage.content.substring(0, 100) + '...');
      editorRef.current.innerHTML = currentPage.content;
    } else {
      console.log('EditableCanvas: Missing editorRef or currentPage', { hasRef: !!editorRef.current, hasPage: !!currentPage });
    }
  }, [state.currentPage, currentPage?.content]);
  const handleContentChange = () => {
    if (editorRef.current) {
      updateContent(editorRef.current.innerHTML);
    }
  };
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        const imageElement: PageElement = {
          id: `img-${Date.now()}`,
          type: 'image',
          position: {
            x: 100,
            y: 100
          },
          size: {
            width: 200,
            height: 150
          },
          src: e.target?.result as string
        };
        addElement(imageElement);
      };
      reader.readAsDataURL(file);
    }
  };
  const addShape = (shapeType: 'rectangle' | 'circle' | 'arrow' | 'line') => {
    const shapeElement: PageElement = {
      id: `shape-${Date.now()}`,
      type: 'shape',
      position: {
        x: 150,
        y: 150
      },
      size: {
        width: 100,
        height: 100
      },
      shapeType,
      styles: {
        backgroundColor: '#3b82f6',
        borderColor: '#1d4ed8',
        borderWidth: 2
      }
    };
    addElement(shapeElement);
  };
  const handleElementMouseDown = (e: React.MouseEvent, elementId: string) => {
    e.preventDefault();
    setIsDragging(true);
    selectElement(elementId);
    const rect = e.currentTarget.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && state.selectedElement) {
      const canvasRect = editorRef.current?.getBoundingClientRect();
      if (canvasRect) {
        const newX = e.clientX - canvasRect.left - dragOffset.x;
        const newY = e.clientY - canvasRect.top - dragOffset.y;
        updateElement(state.selectedElement, {
          position: {
            x: Math.max(0, newX),
            y: Math.max(0, newY)
          }
        });
      }
    }
  };
  const handleMouseUp = () => {
    setIsDragging(false);
  };
  const renderElement = (element: PageElement) => {
    const isSelected = state.selectedElement === element.id;
    const baseClasses = `absolute cursor-move ${isSelected ? 'ring-2 ring-blue-500' : ''}`;
    const style = {
      left: element.position.x,
      top: element.position.y,
      width: element.size.width,
      height: element.size.height,
      ...element.styles
    };
    switch (element.type) {
      case 'image':
        return <img key={element.id} src={element.src} alt="Uploaded content" className={baseClasses} style={style} onMouseDown={e => handleElementMouseDown(e, element.id)} draggable={false} />;
      case 'shape':
        const ShapeComponent = () => {
          switch (element.shapeType) {
            case 'rectangle':
              return <div className="w-full h-full border-2" style={element.styles} />;
            case 'circle':
              return <div className="w-full h-full border-2 rounded-full" style={element.styles} />;
            case 'arrow':
              return <svg className="w-full h-full" viewBox="0 0 100 100">
                  <path d="M10 50 L70 50 M60 40 L70 50 L60 60" stroke={element.styles?.borderColor || '#000'} strokeWidth={element.styles?.borderWidth || 2} fill="none" />
                </svg>;
            case 'line':
              return <svg className="w-full h-full" viewBox="0 0 100 100">
                  <line x1="10" y1="50" x2="90" y2="50" stroke={element.styles?.borderColor || '#000'} strokeWidth={element.styles?.borderWidth || 2} />
                </svg>;
            default:
              return null;
          }
        };
        return <div key={element.id} className={baseClasses} style={style} onMouseDown={e => handleElementMouseDown(e, element.id)}>
            <ShapeComponent />
          </div>;
      default:
        return null;
    }
  };
  const pageStyles = {
    backgroundColor: currentPage?.styles?.backgroundColor || '#ffffff',
    fontFamily: currentPage?.styles?.fontFamily || 'Inter',
    fontSize: currentPage?.styles?.fontSize || 16,
    lineHeight: currentPage?.styles?.lineHeight || 1.6,
    color: currentPage?.styles?.textColor || '#000000',
    padding: currentPage?.styles?.margins ? `${currentPage.styles.margins.top}px ${currentPage.styles.margins.right}px ${currentPage.styles.margins.bottom}px ${currentPage.styles.margins.left}px` : '40px',
    backgroundImage: currentPage?.styles?.backgroundGradient ? currentPage.styles.backgroundGradient : undefined
  };
  if (!currentPage) {
    return <div>Loading...</div>;
  }
  return <div className="flex-1 flex flex-col bg-gray-100">
      {/* Canvas Toolbar */}
      <div className="flex items-center gap-2 p-3 border-b border-gray-200 bg-[rgb(212,125,247)]">
        <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
          <Upload className="h-4 w-4 mr-1" />
          Image
        </Button>
        
        <Separator orientation="vertical" className="h-6" />
        
        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" onClick={() => addShape('rectangle')}>
            <Square className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => addShape('circle')}>
            <Circle className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => addShape('arrow')}>
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => addShape('line')}>
            <Line className="h-4 w-4" />
          </Button>
        </div>

        <Separator orientation="vertical" className="h-6" />

        <Button variant="outline" size="sm" onClick={() => setShowGrid(!showGrid)}>
          <Grid3X3 className="h-4 w-4" />
        </Button>

        {state.selectedElement && <>
            <Separator orientation="vertical" className="h-6" />
            <Button variant="outline" size="sm" onClick={() => deleteElement(state.selectedElement!)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </>}

        <div className="ml-auto flex items-center gap-2">
          <Badge variant="secondary">Page {state.currentPage + 1} of {state.pages.length}</Badge>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 p-8 overflow-auto bg-[rgb(92,89,89)]">
        <Card className="rounded-lg border text-card-foreground mx-auto shadow-lg bg-[rgb(217,210,210)]" style={{
        width: '8.5in',
        minHeight: '11in'
      }}>
          <div ref={editorRef} className={`relative w-full min-h-full outline-none editor-canvas ${showGrid ? 'bg-grid' : ''} p-8`} style={pageStyles} contentEditable={!state.isPreviewMode} onInput={handleContentChange} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} suppressContentEditableWarning={true}>
            {/* Render page elements */}
            {currentPage.elements?.map(renderElement)}
            {/* Fallback content if page is empty */}
            {!currentPage.content || currentPage.content.trim() === '' ? (
              <div className="text-gray-500 italic">
                <p>No content yet. Generate an eBook or start writing...</p>
              </div>
            ) : null}
          </div>
        </Card>
      </div>

      {/* Enhanced Page Navigation */}
      <div className="flex items-center justify-between p-4 bg-white border-t border-gray-200">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-gray-500" />
          <span className="text-sm text-gray-600">eBook Pages</span>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Previous Page */}
          <Button variant="outline" size="sm" onClick={() => state.currentPage > 0 && setCurrentPage(state.currentPage - 1)} disabled={state.currentPage === 0} className="flex items-center gap-1">
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          
          {/* Page Indicator */}
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="px-3 py-1">
              Page {state.currentPage + 1} of {state.pages.length}
            </Badge>
            {state.isPreviewMode && <Badge variant="outline" className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                Preview
              </Badge>}
          </div>
          
          {/* Next Page */}
          <Button variant="outline" size="sm" onClick={() => state.currentPage < state.pages.length - 1 && setCurrentPage(state.currentPage + 1)} disabled={state.currentPage === state.pages.length - 1} className="flex items-center gap-1">
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => addPage()} className="flex items-center gap-1">
            <Plus className="h-4 w-4" />
            Add Page
          </Button>
        </div>
      </div>

      {/* Hidden file input */}
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
    </div>;
}