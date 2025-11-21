import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import {
  BookOpen,
  FileText,
  Clock,
  CheckCircle,
  Loader2,
  AlertCircle,
  Eye,
  Download
} from 'lucide-react';
import { GeneratedEBook, ChapterOutline, GeneratedChapter } from '@/types/generated-content';

interface GeneratedContentPanelProps {
  generatedEBook: GeneratedEBook | null;
  onChapterClick: (chapterNumber: number) => void;
  onGenerateChapter: (chapterNumber: number) => void;
  currentChapter: number;
  isGeneratingChapter: boolean;
}

export function GeneratedContentPanel({ 
  generatedEBook, 
  onChapterClick, 
  onGenerateChapter,
  currentChapter,
  isGeneratingChapter 
}: GeneratedContentPanelProps) {
  const [expandedSections, setExpandedSections] = useState({
    chapters: true
  });

  if (!generatedEBook) {
    return (
      <div className="w-64 bg-gray-50 border-r border-gray-200 h-full flex items-center justify-center">
        <div className="text-center p-6">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600 text-sm">Generate an eBook to see the content structure here</p>
        </div>
      </div>
    );
  }

  const completedChapters = generatedEBook.chapters.filter(ch => ch.status === 'completed').length;
  const totalChapters = generatedEBook.tableOfContents.length;
  const progress = (completedChapters / totalChapters) * 100;

  const getChapterStatus = (chapterNumber: number) => {
    const chapter = generatedEBook.chapters.find(ch => ch.number === chapterNumber);
    return chapter?.status || 'pending';
  };

  const getStatusIcon = (status: string, isGenerating: boolean, chapterNumber: number) => {
    if (isGenerating && currentChapter === chapterNumber) {
      return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />;
    }
    
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'generating':
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="h-5 w-5 text-blue-600" />
          <h2 className="font-semibold text-gray-900">Generated eBook</h2>
        </div>
        <div className="space-y-2">
          <h3 className="font-medium text-sm text-gray-800 line-clamp-2">{generatedEBook.title}</h3>
          {generatedEBook.subtitle && (
            <p className="text-xs text-gray-600 line-clamp-1">{generatedEBook.subtitle}</p>
          )}
          <div className="flex items-center gap-2">
            <Progress value={progress} className="flex-1 h-2" />
            <span className="text-xs text-gray-500">{completedChapters}/{totalChapters}</span>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-3 space-y-3">
          {/* Chapters Navigation */}
          <Card>
            <CardHeader 
              className="pb-2 cursor-pointer"
              onClick={() => setExpandedSections(prev => ({ ...prev, chapters: !prev.chapters }))}
            >
              <CardTitle className="text-sm flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Chapters
                </span>
                <Badge variant="secondary" className="text-xs">Navigate</Badge>
              </CardTitle>
            </CardHeader>
            {expandedSections.chapters && (
              <CardContent className="pt-0 space-y-0.5 px-2">
                {/* Introduction */}
                <Button
                  variant={currentChapter === 0 ? "default" : "ghost"}
                  size="sm"
                  className="w-full justify-start text-xs h-7"
                  onClick={() => onChapterClick(0)}
                >
                  <div className="flex items-center gap-2 w-full">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    <span className="flex-1 text-left">Introduction</span>
                    <Eye className="h-3 w-3" />
                  </div>
                </Button>

                <Separator className="my-1" />

                {/* Chapters */}
                {generatedEBook.tableOfContents.map((chapter) => {
                  const status = getChapterStatus(chapter.number);
                  const isCurrentlyGenerating = isGeneratingChapter && currentChapter === chapter.number;
                  
                  return (
                    <div key={chapter.id} className="space-y-0.5">
                      <Button
                        variant={currentChapter === chapter.number ? "default" : "ghost"}
                        size="sm"
                        className="w-full justify-start text-xs h-7"
                        onClick={() => {
                          if (status === 'completed') {
                            onChapterClick(chapter.number);
                          } else {
                            onGenerateChapter(chapter.number);
                          }
                        }}
                        disabled={isCurrentlyGenerating}
                      >
                        <div className="flex items-center gap-2 w-full">
                          {getStatusIcon(status, isCurrentlyGenerating, chapter.number)}
                          <span className="flex-1 text-left truncate">
                            Ch. {chapter.number}: {chapter.title}
                          </span>
                          {status === 'completed' ? (
                            <Eye className="h-3 w-3" />
                          ) : (
                            <span className="text-xs text-gray-500">
                              {isCurrentlyGenerating ? 'Generating...' : 'Generate'}
                            </span>
                          )}
                        </div>
                      </Button>
                      
                      {status === 'completed' && (
                        <div className="ml-6 text-xs text-gray-500">
                          {generatedEBook.chapters.find(ch => ch.number === chapter.number)?.wordCount || 0} words
                        </div>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            )}
          </Card>

          {/* Generation Info */}
          <Card className="bg-gray-50">
            <CardContent className="p-3">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-600">Topic:</span>
                  <span className="font-medium">{generatedEBook.generationSettings.topic}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Audience:</span>
                  <span className="font-medium">{generatedEBook.generationSettings.audience}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tone:</span>
                  <span className="font-medium capitalize">{generatedEBook.generationSettings.tone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">AI Model:</span>
                  <span className="font-medium">{generatedEBook.generationSettings.aiModel}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>

      {/* Footer Actions */}
      <div className="p-3 border-t border-gray-200">
        <Button variant="outline" size="sm" className="w-full">
          <Download className="h-4 w-4 mr-2" />
          Export eBook
        </Button>
      </div>
    </div>
  );
}