import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  Wand2,
  Palette,
  Layout,
  Image,
  Type,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Download,
  Lightbulb,
  BookOpen,
  Feather
} from 'lucide-react';
import { useEditor } from '@/contexts/EditorContext';
import { AIStyleSuggestion } from '@/types/editor';

const AI_STYLE_PRESETS: AIStyleSuggestion[] = [
  {
    name: 'Classic Professional',
    description: 'Traditional business and academic style with serif fonts and conservative colors',
    colorPalette: {
      primary: '#1a365d',
      secondary: '#2d3748',
      accent: '#3182ce',
      background: '#ffffff',
      text: '#2d3748'
    },
    fontPairing: {
      title: 'Playfair Display',
      body: 'Crimson Text'
    },
    layout: {
      margins: { top: 60, right: 50, bottom: 60, left: 50 },
      lineHeight: 1.8,
      paragraphSpacing: 24
    }
  },
  {
    name: 'Modern Clean',
    description: 'Contemporary minimalist design with sans-serif fonts and clean spacing',
    colorPalette: {
      primary: '#0f172a',
      secondary: '#475569',
      accent: '#06b6d4',
      background: '#ffffff',
      text: '#334155'
    },
    fontPairing: {
      title: 'Inter',
      body: 'Source Sans Pro'
    },
    layout: {
      margins: { top: 40, right: 40, bottom: 40, left: 40 },
      lineHeight: 1.6,
      paragraphSpacing: 20
    }
  },
  {
    name: 'Elegant Narrative',
    description: 'Sophisticated storytelling style with elegant typography and warm tones',
    colorPalette: {
      primary: '#7c2d12',
      secondary: '#a16207',
      accent: '#dc2626',
      background: '#fefdf8',
      text: '#451a03'
    },
    fontPairing: {
      title: 'Cormorant Garamond',
      body: 'Libre Baskerville'
    },
    layout: {
      margins: { top: 50, right: 45, bottom: 50, left: 45 },
      lineHeight: 1.7,
      paragraphSpacing: 22
    }
  }
];

const IMAGE_SUGGESTIONS = [
  'Professional workspace with laptop and coffee',
  'Abstract geometric patterns',
  'Nature landscape for inspiration',
  'Minimalist office setup',
  'Books and reading materials',
  'Creative workspace with design tools'
];

export function AIDesignAssistant() {
  const { state, updatePageStyles } = useEditor();
  const [isExpanded, setIsExpanded] = useState(true);
  const [selectedStyle, setSelectedStyle] = useState<AIStyleSuggestion | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const currentPage = state.pages[state.currentPage];

  const applyStylePreset = (style: AIStyleSuggestion) => {
    setSelectedStyle(style);
    updatePageStyles(currentPage.id, {
      backgroundColor: style.colorPalette.background,
      fontFamily: style.fontPairing.body,
      textColor: style.colorPalette.text,
      margins: style.layout.margins
    });
  };

  const generateCustomStyle = async () => {
    if (!customPrompt.trim()) return;
    
    setIsGenerating(true);
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock AI-generated style based on prompt
    const generatedStyle: AIStyleSuggestion = {
      name: 'Custom AI Style',
      description: `Generated style based on: "${customPrompt}"`,
      colorPalette: {
        primary: '#' + Math.floor(Math.random()*16777215).toString(16),
        secondary: '#' + Math.floor(Math.random()*16777215).toString(16),
        accent: '#' + Math.floor(Math.random()*16777215).toString(16),
        background: '#ffffff',
        text: '#000000'
      },
      fontPairing: {
        title: 'Inter',
        body: 'Open Sans'
      },
      layout: {
        margins: { top: 40, right: 40, bottom: 40, left: 40 },
        lineHeight: 1.6,
        paragraphSpacing: 20
      }
    };
    
    applyStylePreset(generatedStyle);
    setIsGenerating(false);
  };

  const beautifyPage = async () => {
    setIsGenerating(true);
    // Simulate AI beautification
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Apply automatic improvements
    updatePageStyles(currentPage.id, {
      margins: { top: 50, right: 45, bottom: 50, left: 45 },
      lineHeight: 1.7
    });
    
    setIsGenerating(false);
  };

  return (
    <div className="w-80 bg-gray-50 border-r border-gray-200 h-full overflow-y-auto">
      <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
        <CollapsibleTrigger asChild>
          <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200 cursor-pointer hover:bg-gray-50">
            <div className="flex items-center gap-2">
              <Wand2 className="h-5 w-5 text-purple-600" />
              <h2 className="font-semibold text-gray-900">AI Design Assistant</h2>
            </div>
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </div>
        </CollapsibleTrigger>
        
        <CollapsibleContent className="p-4 space-y-6">
          {/* AI Style Generator */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Sparkles className="h-4 w-4 text-yellow-500" />
                AI Style Generator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-xs text-gray-600">Describe your desired style</Label>
                <Textarea
                  placeholder="e.g., Modern tech book with blue accents and clean typography..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  className="mt-1 text-sm"
                  rows={3}
                />
              </div>
              <Button 
                onClick={generateCustomStyle}
                disabled={isGenerating || !customPrompt.trim()}
                className="w-full"
                size="sm"
              >
                {isGenerating ? 'Generating...' : 'Generate Style'}
              </Button>
            </CardContent>
          </Card>

          {/* Layout Presets */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Layout className="h-4 w-4 text-blue-500" />
                Layout Presets
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {AI_STYLE_PRESETS.map((preset, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {preset.name === 'Classic Professional' && <BookOpen className="h-4 w-4 text-gray-600" />}
                      {preset.name === 'Modern Clean' && <Lightbulb className="h-4 w-4 text-blue-500" />}
                      {preset.name === 'Elegant Narrative' && <Feather className="h-4 w-4 text-amber-600" />}
                      <span className="font-medium text-sm">{preset.name}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => applyStylePreset(preset)}
                      className="text-xs"
                    >
                      Apply
                    </Button>
                  </div>
                  <p className="text-xs text-gray-600">{preset.description}</p>
                  <div className="flex gap-1">
                    {Object.values(preset.colorPalette).slice(0, 4).map((color, colorIndex) => (
                      <div
                        key={colorIndex}
                        className="w-4 h-4 rounded border border-gray-300"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  {index < AI_STYLE_PRESETS.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Image Recommender */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Image className="h-4 w-4 text-green-500" />
                Image Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-xs text-gray-600 mb-3">
                Based on your content, here are some image ideas:
              </p>
              {IMAGE_SUGGESTIONS.map((suggestion, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded text-xs">
                  <span>{suggestion}</span>
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                    <Download className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Typography Enhancer */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Type className="h-4 w-4 text-indigo-500" />
                Typography Enhancer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <Label className="text-xs text-gray-600">Current Font Pairing</Label>
                <div className="text-sm">
                  <div>Title: <span className="font-medium">{currentPage.styles.fontFamily}</span></div>
                  <div>Body: <span className="font-medium">{currentPage.styles.fontFamily}</span></div>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-gray-600">Readability Score</Label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-4/5"></div>
                  </div>
                  <Badge variant="secondary" className="text-xs">Good</Badge>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                Suggest Improvements
              </Button>
            </CardContent>
          </Card>

          {/* AI Page Beautifier */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Palette className="h-4 w-4 text-pink-500" />
                Page Beautifier
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600 mb-3">
                Let AI automatically enhance your page layout and spacing for optimal visual harmony.
              </p>
              <Button 
                onClick={beautifyPage}
                disabled={isGenerating}
                className="w-full"
                size="sm"
              >
                {isGenerating ? 'Beautifying...' : 'Beautify Page with AI'}
              </Button>
            </CardContent>
          </Card>

          {/* Selected Style Info */}
          {selectedStyle && (
            <Card className="border-purple-200 bg-purple-50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-purple-800">Applied Style</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="font-medium text-sm text-purple-900">{selectedStyle.name}</div>
                  <div className="text-xs text-purple-700">{selectedStyle.description}</div>
                  <div className="flex gap-1 mt-2">
                    {Object.values(selectedStyle.colorPalette).map((color, index) => (
                      <div
                        key={index}
                        className="w-3 h-3 rounded border border-purple-300"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}