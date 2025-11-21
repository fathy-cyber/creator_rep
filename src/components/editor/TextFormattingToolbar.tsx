import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Toggle } from '@/components/ui/toggle';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Bold, Italic, Underline, Strikethrough, AlignLeft, AlignCenter, AlignRight, AlignJustify, Palette, Undo, Redo, Save, Eye, EyeOff, List, ListOrdered } from 'lucide-react';
import { useEditor } from '@/contexts/EditorContext';
const GOOGLE_FONTS = ['Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Playfair Display', 'Merriweather', 'Source Sans Pro', 'Nunito', 'Poppins', 'Crimson Text', 'Libre Baskerville', 'Cormorant Garamond', 'EB Garamond'];
export function TextFormattingToolbar() {
  const {
    state,
    undo,
    redo,
    togglePreview,
    saveState,
    updatePageStyles
  } = useEditor();
  const [currentFont, setCurrentFont] = useState('Inter');
  const [currentSize, setCurrentSize] = useState(16);
  const [textColor, setTextColor] = useState('#000000');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const currentPage = state.pages[state.currentPage];
  const handleFormatCommand = (command: string, value?: string) => {
    try {
      document.execCommand(command, false, value);
    } catch (error) {
      console.warn('Format command failed:', command, error);
    }
  };
  const handleFontChange = (fontFamily: string) => {
    setCurrentFont(fontFamily);
    if (currentPage) {
      updatePageStyles(currentPage.id, {
        fontFamily
      });
    }
  };
  const handleFontSizeChange = (fontSize: number[]) => {
    const size = fontSize[0];
    setCurrentSize(size);
    if (currentPage) {
      updatePageStyles(currentPage.id, {
        fontSize: size
      });
    }
  };
  const handleTextColorChange = (color: string) => {
    setTextColor(color);
    if (currentPage) {
      updatePageStyles(currentPage.id, {
        textColor: color
      });
    }
  };
  const handleBackgroundColorChange = (color: string) => {
    setBackgroundColor(color);
    if (currentPage) {
      updatePageStyles(currentPage.id, {
        backgroundColor: color
      });
    }
  };
  return <div className="flex flex-wrap items-center gap-2 p-3 border-b border-gray-200 shadow-sm bg-[rgb(104,177,255)]">
      {/* Font Family */}
      <Select value={currentFont} onValueChange={handleFontChange}>
        <SelectTrigger className="w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {GOOGLE_FONTS.map(font => <SelectItem key={font} value={font} style={{
          fontFamily: font
        }}>
              {font}
            </SelectItem>)}
        </SelectContent>
      </Select>

      {/* Font Size */}
      <div className="flex items-center gap-2 min-w-32">
        <Label className="text-xs">Size</Label>
        <Slider value={[currentSize]} onValueChange={handleFontSizeChange} min={8} max={72} step={1} className="w-20" />
        <span className="text-xs w-8">{currentSize}px</span>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Text Formatting */}
      <div className="flex items-center gap-1">
        <Button variant="outline" size="sm" onClick={() => handleFormatCommand('bold')}>
          <Bold className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => handleFormatCommand('italic')}>
          <Italic className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => handleFormatCommand('underline')}>
          <Underline className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => handleFormatCommand('strikeThrough')}>
          <Strikethrough className="h-4 w-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Colors */}
      <div className="flex items-center gap-1">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="w-8 h-8 p-0">
              <Palette className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64">
            <div className="space-y-3">
              <div>
                <Label className="text-sm">Text Color</Label>
                <Input type="color" value={textColor} onChange={e => handleTextColorChange(e.target.value)} className="w-full h-8 mt-1" />
              </div>
              <div>
                <Label className="text-sm">Background Color</Label>
                <Input type="color" value={backgroundColor} onChange={e => handleBackgroundColorChange(e.target.value)} className="w-full h-8 mt-1" />
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Alignment */}
      <div className="flex items-center gap-1">
        <Button variant="outline" size="sm" onClick={() => handleFormatCommand('justifyLeft')}>
          <AlignLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => handleFormatCommand('justifyCenter')}>
          <AlignCenter className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => handleFormatCommand('justifyRight')}>
          <AlignRight className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => handleFormatCommand('justifyFull')}>
          <AlignJustify className="h-4 w-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Heading Levels */}
      <Select defaultValue="p" onValueChange={value => handleFormatCommand('formatBlock', value)}>
        <SelectTrigger className="w-20">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="p">P</SelectItem>
          <SelectItem value="h1">H1</SelectItem>
          <SelectItem value="h2">H2</SelectItem>
          <SelectItem value="h3">H3</SelectItem>
          <SelectItem value="h4">H4</SelectItem>
          <SelectItem value="h5">H5</SelectItem>
          <SelectItem value="h6">H6</SelectItem>
        </SelectContent>
      </Select>

      {/* Lists */}
      <div className="flex items-center gap-1">
        <Button variant="outline" size="sm" onClick={() => handleFormatCommand('insertUnorderedList')}>
          <List className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => handleFormatCommand('insertOrderedList')}>
          <ListOrdered className="h-4 w-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Actions */}
      <div className="flex items-center gap-1">
        <Button variant="outline" size="sm" onClick={undo}>
          <Undo className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={redo}>
          <Redo className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={saveState}>
          <Save className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={togglePreview}>
          {state.isPreviewMode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </Button>
      </div>
    </div>;
}