import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, PenTool, Download, FileText, Wand2, Sparkles, Layout, Type, Image, Palette } from 'lucide-react';
import { EditorProvider } from '@/contexts/EditorContext';
import { TextFormattingToolbar } from '@/components/editor/TextFormattingToolbar';
import { EditableCanvas } from '@/components/editor/EditableCanvas';
import { ExportPanel } from '@/components/editor/ExportPanel';
import { OptionsPanel } from '@/components/editor/OptionsPanel';
import { GeneratedContentPanel } from '@/components/editor/GeneratedContentPanel';
import { EBookViewPanel } from '@/components/editor/EBookViewPanel';
import { useEditor } from '@/contexts/EditorContext';
function DesignEditor() {
  const [activeTab, setActiveTab] = useState('write');
  const {
    state,
    updateContent,
    updateGeneratedChapter
  } = useEditor();
  const [currentChapter, setCurrentChapter] = useState(0);
  const [isGeneratingChapter, setIsGeneratingChapter] = useState(false);

  // Handle chapter navigation
  const handleChapterClick = (chapterNumber: number) => {
    setCurrentChapter(chapterNumber);
    if (chapterNumber === 0) {
      // Show introduction
      if (state.generatedEBook?.introduction) {
        updateContent(state.generatedEBook.introduction);
      }
    } else {
      // Show chapter content if available
      const chapter = state.generatedEBook?.chapters.find(ch => ch.number === chapterNumber);
      if (chapter && chapter.status === 'completed') {
        updateContent(chapter.content);
      }
    }
  };

  // Handle chapter generation
  const handleGenerateChapter = async (chapterNumber: number) => {
    if (!state.generatedEBook) return;
    setCurrentChapter(chapterNumber);
    setIsGeneratingChapter(true);
    try {
      // Simulate AI chapter generation
      const chapterOutline = state.generatedEBook.tableOfContents.find(toc => toc.number === chapterNumber);
      if (!chapterOutline) return;

      // Call OpenAI API to generate chapter content
      const chapterPrompt = `You are writing a comprehensive chapter for an eBook titled "${state.generatedEBook.title}" targeting ${state.generatedEBook.generationSettings.audience} with a ${state.generatedEBook.generationSettings.tone} tone.\n\nChapter Title: ${chapterOutline.title}\nChapter Description: ${chapterOutline.description}\nKey Points to Cover: ${chapterOutline.keyPoints.join(', ')}\n\nWrite a detailed, well-structured chapter (2000-3000 words) in HTML format. Include:\n- Proper headings (h1, h2, h3)\n- Multiple paragraphs with detailed explanations\n- Practical examples and actionable advice\n- Lists and bullet points where appropriate\n- A strong conclusion that ties to the overall eBook theme\n\nMake it engaging, informative, and valuable for the target audience.`;
      
      // Get API settings from localStorage
      const apiSettings = {
        apiKey: localStorage.getItem('openai_api_key') || '',
        model: state.generatedEBook.generationSettings.aiModel,
        maxTokens: 4000,
        temperature: 0.7,
        topP: 0.9
      };
      
      if (!apiSettings.apiKey) {
        throw new Error('OpenAI API key not found. Please regenerate the eBook with your API key.');
      }
      
      const chapterContent = await callOpenAIForChapter(chapterPrompt, apiSettings);

      // No simulation delay - using real OpenAI API

      // Calculate word count
      const wordCount = chapterContent.replace(/<[^>]*>/g, '').split(/\s+/).filter(word => word.length > 0).length;

      // Update the chapter in context
      updateGeneratedChapter(chapterNumber, chapterContent, wordCount);

      // Display the generated content
      updateContent(chapterContent);
    } catch (error) {
      console.error('Chapter generation failed:', error);
    } finally {
      setIsGeneratingChapter(false);
    }
  };
  return <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between rounded-[10px] bg-[rgb(0,128,117)]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">eBook Design Studio</h1>
            </div>
            <Badge variant="secondary" className="text-xs">
              Manual Design + Templates
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3 bg-[rgb(58,0,250)]">
              <FileText className="h-4 w-4 mr-1" />
              Save Project
            </Button>
            <Button variant="outline" size="sm" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3 bg-[rgb(250,0,21)]">
              <Download className="h-4 w-4 mr-1" />
              Quick Export
            </Button>
          </div>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-3 bg-white border-b border-gray-200 rounded-none h-12">
          <TabsTrigger value="write" className="justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 text-[rgb(1,4,13)] md:text-base bg-[rgb(247,255,0)]">
            <BookOpen className="h-4 w-4" />
            eBook View
          </TabsTrigger>
          <TabsTrigger value="design" className="justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm flex items-center gap-2 data-[state=active]:bg-purple-50 data-[state=active]:text-purple-700 md:text-xl bg-[rgb(255,0,89)] text-[rgb(6,1,12)]">
            <Wand2 className="h-4 w-4" />
            Design
          </TabsTrigger>
          <TabsTrigger value="export" className="justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm flex items-center gap-2 data-[state=active]:bg-green-50 data-[state=active]:text-green-700 md:text-base bg-[rgb(18,216,79)] text-[rgb(0,19,7)]">
            <Download className="h-4 w-4" />
            Export
          </TabsTrigger>
        </TabsList>

        {/* eBook View Tab */}
        <TabsContent value="write" className="flex-1 flex flex-col m-0">
          {!state.generatedEBook ? (
            <EBookViewPanel />
          ) : (
            <div className="flex-1 flex">
              <GeneratedContentPanel
                generatedEBook={state.generatedEBook}
                onChapterClick={handleChapterClick}
                onGenerateChapter={handleGenerateChapter}
                currentChapter={currentChapter}
                isGeneratingChapter={isGeneratingChapter}
              />
              <EditableCanvas />
            </div>
          )}
        </TabsContent>

        {/* Design Tab */}
        <TabsContent value="design" className="flex-1 flex flex-col m-0">
          <TextFormattingToolbar />
          <div className="flex-1 flex">
            {state.generatedEBook && <GeneratedContentPanel generatedEBook={state.generatedEBook} onChapterClick={handleChapterClick} onGenerateChapter={handleGenerateChapter} currentChapter={currentChapter} isGeneratingChapter={isGeneratingChapter} />}
            <EditableCanvas />
            <OptionsPanel />
          </div>
        </TabsContent>

        {/* Export Tab */}
        <TabsContent value="export" className="flex-1 flex flex-col m-0">
          <div className="flex-1 flex">
            <div className="flex-1 p-6 bg-[rgb(174,169,169)]">
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Export Your eBook</h2>
                  <p className="text-gray-600">
                    Choose your export format and preview how your eBook will look on different devices
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="text-center p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader className="pb-2">
                      <FileText className="h-8 w-8 mx-auto text-red-500" />
                      <CardTitle className="text-sm">PDF</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs text-gray-600">Perfect for print and digital reading</p>
                      <Button size="sm" className="mt-2 w-full">Export PDF</Button>
                    </CardContent>
                  </Card>

                  <Card className="text-center p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader className="pb-2">
                      <BookOpen className="h-8 w-8 mx-auto text-blue-500" />
                      <CardTitle className="text-sm">EPUB</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs text-gray-600">Standard eBook format for most readers</p>
                      <Button size="sm" className="mt-2 w-full">Export EPUB</Button>
                    </CardContent>
                  </Card>

                  <Card className="text-center p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader className="pb-2">
                      <FileText className="h-8 w-8 mx-auto text-blue-600" />
                      <CardTitle className="text-sm">DOCX</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs text-gray-600">Microsoft Word format for editing</p>
                      <Button size="sm" className="mt-2 w-full">Export DOCX</Button>
                    </CardContent>
                  </Card>

                  <Card className="text-center p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader className="pb-2">
                      <Layout className="h-8 w-8 mx-auto text-green-500" />
                      <CardTitle className="text-sm">HTML</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs text-gray-600">Web-ready format with styles</p>
                      <Button size="sm" className="mt-2 w-full">Export HTML</Button>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-yellow-500" />
                      AI-Powered Export Features
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <Type className="h-6 w-6 mx-auto text-purple-600 mb-2" />
                      <h3 className="font-medium text-sm mb-1">Smart Typography</h3>
                      <p className="text-xs text-gray-600">AI optimizes fonts and spacing for each format</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <Image className="h-6 w-6 mx-auto text-blue-600 mb-2" />
                      <h3 className="font-medium text-sm mb-1">Image Optimization</h3>
                      <p className="text-xs text-gray-600">Automatically resizes images for target format</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <Palette className="h-6 w-6 mx-auto text-green-600 mb-2" />
                      <h3 className="font-medium text-sm mb-1">Color Profiles</h3>
                      <p className="text-xs text-gray-600">Ensures colors look great on all devices</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            <ExportPanel />
          </div>
        </TabsContent>
      </Tabs>
    </div>;
}
export default function EBookDesignEditor() {
  return <EditorProvider>
      <DesignEditor />
    </EditorProvider>;
}