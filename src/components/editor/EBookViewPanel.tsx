import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
// import { Checkbox } from '@/components/ui/checkbox'; // Not used
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  BookOpen, 
  Brain,
  Key,
  // Settings, // Not used
  Sparkles
} from 'lucide-react';
import { useEditor } from '@/contexts/EditorContext';
// import { EBOOK_TEMPLATES } from '@/data/templates'; // Not used in this component
import { AI_PROVIDERS, DEFAULT_SYSTEM_INSTRUCTIONS, PROMPT_TEMPLATES } from '@/data/ai-providers';
import { GenerationForm } from '@/types/templates';
import { GenerationSettings } from '@/types/ai';
import { GeneratedEBook, ChapterOutline } from '@/types/generated-content';

export function EBookViewPanel() {
  const { state, setGeneratedEBook, updateContent } = useEditor();

  const [generationForm, setGenerationForm] = useState<GenerationForm>({
    topic: '',
    audience: 'General readers',
    tone: 'professional',
    length: 'medium',
    chapters: 5,
    includeImages: false
  });

  const [aiSettings, setAiSettings] = useState<GenerationSettings>({
    provider: 'openai',
    model: 'gpt-4o-mini',
    apiKey: '',
    systemInstructions: DEFAULT_SYSTEM_INSTRUCTIONS,
    userRequest: PROMPT_TEMPLATES.business.user,
    maxTokens: 4000,
    temperature: 0.7,
    topP: 0.9
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const updatePromptTemplate = (category: keyof typeof PROMPT_TEMPLATES) => {
    const template = PROMPT_TEMPLATES[category];
    if (template) {
      setAiSettings(prev => ({
        ...prev,
        systemInstructions: template.system,
        userRequest: template.user
      }));
    }
  };

  const callOpenAI = async (prompt: string, settings: any): Promise<string> => {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${settings.apiKey}`
      },
      body: JSON.stringify({
        model: settings.model,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: settings.maxTokens,
        temperature: settings.temperature,
        top_p: settings.topP
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`;
      throw new Error(`OpenAI API error: ${errorMessage}`);
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('Invalid response format from OpenAI API');
    }
    
    return data.choices[0].message.content || '';
  };

  const handleGenerate = async () => {
    console.log('Generate button clicked!');
    console.log('Generation form:', generationForm);
    console.log('AI settings:', aiSettings);
    
    if (!generationForm.topic.trim()) {
      alert('Please enter a topic for your eBook');
      return;
    }
    
    if (!aiSettings.apiKey.trim()) {
      alert('Please enter your OpenAI API key to generate content');
      return;
    }
    
    setIsGenerating(true);
    
    try {
      // Call OpenAI API to generate eBook structure
      console.log('Calling OpenAI API for eBook generation...');
      
      const structurePrompt = `${aiSettings.systemInstructions}\\n\\nGenerate a comprehensive eBook structure for the topic \"${generationForm.topic}\" targeting ${generationForm.audience} with a ${generationForm.tone} tone. The eBook should have ${generationForm.chapters} chapters.\\n\\nPlease provide:\\n1. A compelling title\\n2. A brief subtitle\\n3. A comprehensive outline (2-3 sentences)\\n4. ${generationForm.chapters} chapter titles that are specific and engaging\\n5. A detailed introduction (300-500 words in HTML format)\\n\\nFormat the response as JSON with this structure:\\n{\\n  \"title\": \"Main Title\",\\n  \"subtitle\": \"Subtitle\",\\n  \"outline\": \"Brief outline\",\\n  \"chapterTitles\": [\"Chapter 1 title\", \"Chapter 2 title\", ...],\\n  \"introduction\": \"<h1>Introduction</h1><p>Introduction content in HTML...</p>\"\\n}`;
      
      const structureResponse = await callOpenAI(structurePrompt, aiSettings);
      let eBookStructure;
      
      try {
        eBookStructure = JSON.parse(structureResponse);
      } catch (error) {
        console.error('Failed to parse OpenAI response:', error);
        throw new Error('Failed to generate eBook structure. Please try again.');
      }
      
      const eBookTitle = eBookStructure.title || `${generationForm.topic}: A Comprehensive Guide`;
      const eBookSubtitle = eBookStructure.subtitle || `A ${generationForm.tone} guide for ${generationForm.audience}`;
      const eBookOutline = eBookStructure.outline || `This eBook explores ${generationForm.topic} in depth, targeting ${generationForm.audience}.`;
      const chapterTitles = eBookStructure.chapterTitles || [];
      const introduction = eBookStructure.introduction || `<h1>Introduction</h1><p>Welcome to this comprehensive guide on ${generationForm.topic}.</p>`;
      
      console.log('Generated eBook structure:', {
        title: eBookTitle,
        subtitle: eBookSubtitle,
        introduction: introduction.substring(0, 200) + '...',
        chapterCount: finalChapterTitles?.length || 0
      });
      
      // Use AI-generated chapter titles or fallback to generated ones
      const finalChapterTitles = chapterTitles.length >= generationForm.chapters 
        ? chapterTitles.slice(0, generationForm.chapters)
        : generateFallbackChapterTitles(generationForm.topic, generationForm.chapters);
      
      function generateFallbackChapterTitles(topic: string, totalChapters: number) {
        const baseChapters = [
          `Introduction to ${topic}`,
          `Understanding the Fundamentals`,
          `Getting Started with ${topic}`,
          `Advanced Strategies and Techniques`,
          `Best Practices and Implementation`,
          `Common Challenges and Solutions`,
          `Real-World Applications`,
          `Tools and Resources`,
          `Measuring Success and ROI`,
          `Future Trends and Opportunities`,
          `Case Studies and Examples`,
          `Troubleshooting and Problem Solving`,
          `Scaling and Growth Strategies`,
          `Conclusion and Next Steps`
        ];
        return baseChapters.slice(0, totalChapters);
      }
      
      // Generate table of contents
      const tableOfContents: ChapterOutline[] = [];
      for (let i = 1; i <= generationForm.chapters; i++) {
        const title = finalChapterTitles[i - 1] || `Chapter ${i}: Advanced Topics`;
        tableOfContents.push({
          id: `chapter-outline-${i}`,
          number: i,
          title,
          description: `Comprehensive coverage of ${title.toLowerCase()} with practical examples and actionable insights.`,
          estimatedLength: '2000-3000 words',
          keyPoints: [
            `Core concepts of ${title.toLowerCase()}`,
            `Practical implementation strategies`,
            `Best practices and tips`
          ]
        });
      }
      
      // Create the generated eBook object
      const generatedEBook: GeneratedEBook = {
        id: `ebook-${Date.now()}`,
        title: eBookTitle,
        subtitle: eBookSubtitle,
        author: 'AI Generated',
        outline: eBookOutline,
        tableOfContents,
        introduction,
        chapters: [],
        generationSettings: {
          topic: generationForm.topic,
          audience: generationForm.audience,
          tone: generationForm.tone,
          totalChapters: generationForm.chapters,
          aiProvider: aiSettings.provider,
          aiModel: aiSettings.model
        },
        createdAt: new Date().toISOString(),
        status: 'completed'
      };
      
      // Store API key for chapter generation
      localStorage.setItem('openai_api_key', aiSettings.apiKey);
      
      // Set the generated eBook in context
      setGeneratedEBook(generatedEBook);
      
      // Update the canvas with the introduction
      console.log('Setting introduction content:', introduction);
      updateContent(introduction);
      
      // Also ensure we're on the first page
      // Note: We might need to add setCurrentPage to the context if it's not available
      
      // Close dialog and show success message
      setIsDialogOpen(false);
      console.log('eBook generated successfully!');
      
      // Small delay to ensure dialog closes before alert
      setTimeout(() => {
        alert(`✅ eBook "${eBookTitle}" generated successfully! Click on chapters in the left panel to generate their content.`);
      }, 100);
      
    } catch (error) {
      console.error('Generation failed:', error);
      alert(`❌ Generation failed: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.`);
    } finally {
      setIsGenerating(false);
    }
  };

  if (!state.generatedEBook) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-2xl mx-4">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
              <BookOpen className="h-8 w-8 text-blue-600" />
              Generate Your eBook
            </CardTitle>
            <p className="text-gray-600 mt-2">
              Create a professional eBook with AI assistance. Enter your topic and let our AI generate a complete structure with chapters.
            </p>
          </CardHeader>
          <CardContent>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="w-full" onClick={() => setIsDialogOpen(true)}>
                  <Zap className="h-5 w-5 mr-2" />
                  Generate New eBook
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    Generate New eBook with AI
                  </DialogTitle>
                </DialogHeader>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
                  {/* Left Column - Content Settings */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <BookOpen className="h-4 w-4 text-blue-600" />
                      <h3 className="font-medium text-gray-900">Content Settings</h3>
                    </div>
                    
                    {/* Topic */}
                    <div>
                      <Label className="text-sm font-medium">Topic *</Label>
                      <Input
                        placeholder="e.g., Digital Marketing, Python Programming, Personal Finance"
                        value={generationForm.topic}
                        onChange={(e) => setGenerationForm(prev => ({ ...prev, topic: e.target.value }))}
                        className="mt-1"
                      />
                    </div>

                    {/* Audience */}
                    <div>
                      <Label className="text-sm font-medium">Target Audience</Label>
                      <Select 
                        value={generationForm.audience} 
                        onValueChange={(value) => setGenerationForm(prev => ({ ...prev, audience: value }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Beginners">Beginners</SelectItem>
                          <SelectItem value="Intermediate learners">Intermediate learners</SelectItem>
                          <SelectItem value="Advanced practitioners">Advanced practitioners</SelectItem>
                          <SelectItem value="Business professionals">Business professionals</SelectItem>
                          <SelectItem value="Students">Students</SelectItem>
                          <SelectItem value="General readers">General readers</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Tone */}
                    <div>
                      <Label className="text-sm font-medium">Writing Tone</Label>
                      <Select 
                        value={generationForm.tone} 
                        onValueChange={(value) => setGenerationForm(prev => ({ ...prev, tone: value }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="professional">Professional</SelectItem>
                          <SelectItem value="casual">Casual</SelectItem>
                          <SelectItem value="academic">Academic</SelectItem>
                          <SelectItem value="creative">Creative</SelectItem>
                          <SelectItem value="technical">Technical</SelectItem>
                          <SelectItem value="friendly">Friendly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Chapters */}
                    <div>
                      <Label className="text-sm font-medium">Number of Chapters</Label>
                      <Select 
                        value={generationForm.chapters.toString()} 
                        onValueChange={(value) => setGenerationForm(prev => ({ ...prev, chapters: parseInt(value) }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 18 }, (_, i) => i + 3).map(num => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} chapters
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Right Column - AI Settings */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Brain className="h-4 w-4 text-purple-600" />
                      <h3 className="font-medium text-gray-900">AI Configuration</h3>
                    </div>
                    
                    {/* AI Provider Selection */}
                    <div>
                      <Label className="text-sm font-medium">AI Provider</Label>
                      <Select 
                        value={aiSettings.provider} 
                        onValueChange={(value) => {
                          const provider = AI_PROVIDERS.find(p => p.id === value);
                          if (provider) {
                            setAiSettings(prev => ({ 
                              ...prev, 
                              provider: value, 
                              model: provider.models[0].id,
                              apiKey: ''
                            }));
                          }
                        }}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {AI_PROVIDERS.map(provider => (
                            <SelectItem key={provider.id} value={provider.id}>
                              {provider.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {/* Model Selection */}
                    <div>
                      <Label className="text-sm font-medium">Model</Label>
                      <Select 
                        value={aiSettings.model} 
                        onValueChange={(value) => setAiSettings(prev => ({ ...prev, model: value }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {AI_PROVIDERS.find(p => p.id === aiSettings.provider)?.models.map(model => (
                            <SelectItem key={model.id} value={model.id}>
                              <div className="space-y-1">
                                <div className="font-medium text-sm">{model.name}</div>
                                <div className="text-xs text-gray-500">{model.description}</div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {/* API Key */}
                    <div>
                      <Label className="text-sm font-medium flex items-center gap-1">
                        <Key className="h-3 w-3" />
                        API Key *
                      </Label>
                      <Input
                        type="password"
                        placeholder={AI_PROVIDERS.find(p => p.id === aiSettings.provider)?.apiKeyPlaceholder || 'Enter API key'}
                        value={aiSettings.apiKey}
                        onChange={(e) => setAiSettings(prev => ({ ...prev, apiKey: e.target.value }))}
                        className="mt-1"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        🔑 <strong>Pro Mode:</strong> Enter your OpenAI API key to generate professional content with AI.
                      </p>
                    </div>
                    
                    {/* System Instructions */}
                    <div>
                      <Label className="text-sm font-medium">System Instructions</Label>
                      <Textarea
                        placeholder="System instructions for the AI..."
                        value={aiSettings.systemInstructions}
                        onChange={(e) => setAiSettings(prev => ({ ...prev, systemInstructions: e.target.value }))}
                        className="mt-1 h-20 text-xs"
                      />
                    </div>
                    
                    {/* User Request Template */}
                    <div>
                      <Label className="text-sm font-medium">User Request Template</Label>
                      <Textarea
                        placeholder="Template for the user request..."
                        value={aiSettings.userRequest || PROMPT_TEMPLATES.business.user}
                        onChange={(e) => setAiSettings(prev => ({ ...prev, userRequest: e.target.value }))}
                        className="mt-1 h-16 text-xs"
                      />
                      <div className="flex flex-wrap gap-1 mt-2">
                        {Object.entries(PROMPT_TEMPLATES).map(([key, template]) => (
                          <Button
                            key={key}
                            variant="outline"
                            size="sm"
                            className="text-xs capitalize"
                            onClick={() => updatePromptTemplate(key as keyof typeof PROMPT_TEMPLATES)}
                          >
                            {key}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Generate Button */}
                <div className="mt-6">
                  <Separator className="mb-4" />
                  <Button 
                    onClick={handleGenerate}
                    disabled={isGenerating || !generationForm.topic.trim() || !aiSettings.apiKey.trim()}
                    className="w-full"
                    size="lg"
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    {isGenerating ? 'Generating eBook...' : 'Generate eBook with AI'}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null; // This will be handled by the main layout when eBook exists
}