import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Palette, Layout, Type, Settings, ChevronDown, ChevronUp, Wand2, Sparkles, BookOpen, Users, MessageSquare, FileText, Image as ImageIcon, Brain, Key, Zap, Info } from 'lucide-react';
import { useEditor } from '@/contexts/EditorContext';
import { EBOOK_TEMPLATES } from '@/data/templates';
import { AI_PROVIDERS, DEFAULT_SYSTEM_INSTRUCTIONS, PROMPT_TEMPLATES } from '@/data/ai-providers';
import { EBookTemplate, GenerationForm, HumanizeOptions } from '@/types/templates';
import { GenerationSettings, AIProvider } from '@/types/ai';
import { GeneratedEBook, ChapterOutline } from '@/types/generated-content';
export function OptionsPanel() {
  const {
    state,
    updatePageStyles,
    setGeneratedEBook,
    updateContent
  } = useEditor();
  const [templatesExpanded, setTemplatesExpanded] = useState(false);
  const [stylesExpanded, setStylesExpanded] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isHumanizing, setIsHumanizing] = useState(false);
  const currentPage = state.pages[state.currentPage];
  if (!currentPage) {
    return <div className="w-80 bg-white border-l border-gray-200 h-full flex items-center justify-center">Loading...</div>;
  }
  const [generationForm, setGenerationForm] = useState<GenerationForm>({
    topic: '',
    audience: '',
    tone: 'professional',
    length: 'medium',
    chapters: 5,
    includeImages: true,
    language: 'English'
  });
  const [aiSettings, setAiSettings] = useState<GenerationSettings>({
    provider: 'openai',
    model: 'gpt-4o-mini',
    apiKey: '',
    systemInstructions: DEFAULT_SYSTEM_INSTRUCTIONS,
    userRequest: '',
    maxTokens: 4000,
    temperature: 0.7,
    topP: 1.0
  });
  const [humanizeOptions, setHumanizeOptions] = useState<HumanizeOptions>({
    improveReadability: true,
    enhanceFlow: true,
    addTransitions: true,
    improveClarity: true,
    makeConversational: false
  });
  const applyTemplate = (template: EBookTemplate) => {
    if (!currentPage) return;
    updatePageStyles(currentPage.id, {
      backgroundColor: template.styles.backgroundColor,
      fontFamily: template.styles.fontFamily,
      fontSize: template.styles.fontSize,
      lineHeight: template.styles.lineHeight,
      textColor: template.styles.textColor,
      margins: template.styles.margins,
      template: template.layout.template
    });
  };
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
  const getSelectedProvider = () => AI_PROVIDERS.find(p => p.id === aiSettings.provider);
  const getSelectedModel = () => getSelectedProvider()?.models.find(m => m.id === aiSettings.model);
  const handleGenerate = async () => {
    console.log('Generate button clicked!');
    console.log('Generation form:', generationForm);
    console.log('AI settings:', aiSettings);
    if (!generationForm.topic.trim()) {
      alert('Please enter a topic for your eBook');
      return;
    }
    setIsGenerating(true);
    try {
      // Prepare the prompt by replacing placeholders
      const userPrompt = aiSettings.userRequest.replace('{topic}', generationForm.topic).replace('{audience}', generationForm.audience).replace('{tone}', generationForm.tone).replace('{chapters}', generationForm.chapters.toString());

      // Log the generation request (in a real implementation, this would call the AI API)
      console.log('Generating eBook with AI:', {
        provider: aiSettings.provider,
        model: aiSettings.model,
        systemInstructions: aiSettings.systemInstructions,
        userPrompt,
        settings: {
          maxTokens: aiSettings.maxTokens,
          temperature: aiSettings.temperature,
          topP: aiSettings.topP
        },
        contentSettings: generationForm
      });

      // Generate eBook structure
      const eBookTitle = `${generationForm.topic}: A Comprehensive Guide`;
      const eBookOutline = `This eBook explores ${generationForm.topic} in depth, targeting ${generationForm.audience}. Written in a ${generationForm.tone} tone, it provides practical insights and actionable strategies across ${generationForm.chapters} comprehensive chapters.`;

      // Generate dynamic chapter titles based on topic
      const generateChapterTitles = (topic: string, totalChapters: number) => {
        const topicLower = topic.toLowerCase();
        const baseChapters = [`Introduction to ${topic}`, `Understanding the Fundamentals`, `Getting Started with ${topic}`, `Advanced Strategies and Techniques`, `Best Practices and Implementation`, `Common Challenges and Solutions`, `Real-World Applications`, `Tools and Resources`, `Measuring Success and ROI`, `Future Trends and Opportunities`, `Case Studies and Examples`, `Troubleshooting and Problem Solving`, `Scaling and Growth Strategies`, `Conclusion and Next Steps`];
        return baseChapters.slice(0, totalChapters).map((title, index) => title.replace('${topic}', topic));
      };
      const chapterTitles = generateChapterTitles(generationForm.topic, generationForm.chapters);

      // Generate table of contents
      const tableOfContents: ChapterOutline[] = [];
      for (let i = 1; i <= generationForm.chapters; i++) {
        const title = chapterTitles[i - 1] || `Chapter ${i}: Advanced Topics`;
        tableOfContents.push({
          id: `chapter-outline-${i}`,
          number: i,
          title,
          description: `Comprehensive coverage of ${title.toLowerCase()} with practical examples and actionable insights.`,
          estimatedLength: '2000-3000 words',
          keyPoints: [`Core concepts of ${title.toLowerCase()}`, `Practical implementation strategies`, `Best practices and tips`]
        });
      }

      // Generate introduction
      const introduction = `<h1>Introduction</h1>
<p>Welcome to this comprehensive guide on ${generationForm.topic}. This eBook has been specifically designed for ${generationForm.audience} who want to master the essential concepts and practical applications in this field.</p>
<p>Throughout the following ${generationForm.chapters} chapters, you'll discover proven strategies, real-world examples, and actionable insights that you can immediately apply to achieve your goals.</p>
<h2>What You'll Learn</h2>
<ul>
<li>Fundamental principles and core concepts</li>
<li>Practical implementation strategies</li>
<li>Real-world case studies and examples</li>
<li>Best practices and common pitfalls to avoid</li>
</ul>
<p>Let's begin this journey together and unlock the full potential of ${generationForm.topic}.</p>`;

      // Create the generated eBook object
      const generatedEBook: GeneratedEBook = {
        id: `ebook-${Date.now()}`,
        title: eBookTitle,
        subtitle: `A ${generationForm.tone} guide for ${generationForm.audience}`,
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

      // Simulate AI generation delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Set the generated eBook in context
      setGeneratedEBook(generatedEBook);

      // Update the canvas with the introduction
      updateContent(introduction);

      // Show success message
      console.log('eBook generated successfully!');
      alert(`✅ eBook "${eBookTitle}" generated successfully! Click on chapters in the left panel to generate their content.`);
    } catch (error) {
      console.error('Generation failed:', error);
      alert('❌ Generation failed. Please try again or check your settings.');
    } finally {
      setIsGenerating(false);
    }
  };
  const handleHumanize = async () => {
    setIsHumanizing(true);
    // Simulate text humanization
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Here you would integrate with a text improvement service
    console.log('Humanizing text with options:', humanizeOptions);
    setIsHumanizing(false);
  };
  const groupedTemplates = EBOOK_TEMPLATES.reduce((acc, template) => {
    if (!acc[template.category]) {
      acc[template.category] = [];
    }
    acc[template.category].push(template);
    return acc;
  }, {} as Record<string, EBookTemplate[]>);
  return <div className="w-80 bg-white border-l border-gray-200 h-full overflow-y-auto custom-scrollbar">
      <div className="p-4 border-b border-gray-200 bg-[rgb(173,109,48)]">
        <h2 className="font-semibold text-gray-900 flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Design Options
        </h2>
      </div>

      <div className="p-4 space-y-4">
        {/* Generate eBook Button */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8 w-full bg-[rgb(20,12,230)]" size="lg">
              <Sparkles className="h-4 w-4 mr-2" />
              Generate eBook
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Generate New eBook
              </DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Content Settings */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <h3 className="font-medium text-gray-900">Content Settings</h3>
                </div>
              <div>
                <Label className="text-sm font-medium">Topic</Label>
                <Input placeholder="e.g., Digital Marketing for Small Business" value={generationForm.topic} onChange={e => setGenerationForm(prev => ({
                  ...prev,
                  topic: e.target.value
                }))} className="mt-1" />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Target Audience</Label>
                <Input placeholder="e.g., Small business owners, beginners" value={generationForm.audience} onChange={e => setGenerationForm(prev => ({
                  ...prev,
                  audience: e.target.value
                }))} className="mt-1" />
              </div>

              <div>
                <Label className="text-sm font-medium">Tone</Label>
                <Select value={generationForm.tone} onValueChange={(value: any) => setGenerationForm(prev => ({
                  ...prev,
                  tone: value
                }))}>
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

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-sm font-medium">Length</Label>
                  <Select value={generationForm.length} onValueChange={(value: any) => setGenerationForm(prev => ({
                    ...prev,
                    length: value
                  }))}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="short">Short (20-30 pages)</SelectItem>
                      <SelectItem value="medium">Medium (50-80 pages)</SelectItem>
                      <SelectItem value="long">Long (100+ pages)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium">Chapters</Label>
                  <Input type="number" min="3" max="20" value={generationForm.chapters} onChange={e => setGenerationForm(prev => ({
                    ...prev,
                    chapters: parseInt(e.target.value) || 5
                  }))} className="mt-1" />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="includeImages" checked={generationForm.includeImages} onCheckedChange={checked => setGenerationForm(prev => ({
                  ...prev,
                  includeImages: !!checked
                }))} />
                <Label htmlFor="includeImages" className="text-sm">Include relevant images</Label>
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
                  <Select value={aiSettings.provider} onValueChange={value => {
                  const provider = AI_PROVIDERS.find(p => p.id === value);
                  if (provider) {
                    setAiSettings(prev => ({
                      ...prev,
                      provider: value,
                      model: provider.models[0].id,
                      apiKey: ''
                    }));
                  }
                }}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {AI_PROVIDERS.map(provider => <SelectItem key={provider.id} value={provider.id}>
                          {provider.name}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Model Selection */}
                <div>
                  <Label className="text-sm font-medium">Model</Label>
                  <Select value={aiSettings.model} onValueChange={value => setAiSettings(prev => ({
                  ...prev,
                  model: value
                }))}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {AI_PROVIDERS.find(p => p.id === aiSettings.provider)?.models.map(model => <SelectItem key={model.id} value={model.id}>
                          <div className="space-y-1">
                            <div className="font-medium text-sm">{model.name}</div>
                            <div className="text-xs text-gray-500">{model.description}</div>
                          </div>
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                
                {/* API Key */}
                <div>
                  <Label className="text-sm font-medium flex items-center gap-1">
                    <Key className="h-3 w-3" />
                    API Key
                  </Label>
                  <Input type="password" placeholder={AI_PROVIDERS.find(p => p.id === aiSettings.provider)?.apiKeyPlaceholder || 'Enter API key'} value={aiSettings.apiKey} onChange={e => setAiSettings(prev => ({
                  ...prev,
                  apiKey: e.target.value
                }))} className="mt-1" />
                  <p className="text-xs text-gray-500 mt-1">
                    💡 <strong>Demo Mode:</strong> API key is optional. Leave empty to generate sample content for testing.
                  </p>
                </div>
                
                {/* System Instructions */}
                <div>
                  <Label className="text-sm font-medium">System Instructions</Label>
                  <Textarea placeholder="System instructions for the AI..." value={aiSettings.systemInstructions} onChange={e => setAiSettings(prev => ({
                  ...prev,
                  systemInstructions: e.target.value
                }))} className="mt-1 h-20 text-xs" />
                </div>
                
                {/* User Request Template */}
                <div>
                  <Label className="text-sm font-medium">User Request Template</Label>
                  <Textarea placeholder="Template for the user request..." value={aiSettings.userRequest || PROMPT_TEMPLATES.business.user} onChange={e => setAiSettings(prev => ({
                  ...prev,
                  userRequest: e.target.value
                }))} className="mt-1 h-16 text-xs" />
                  <div className="flex flex-wrap gap-1 mt-2">
                    {Object.entries(PROMPT_TEMPLATES).map(([key, template]) => <Button key={key} variant="outline" size="sm" className="text-xs capitalize" onClick={() => updatePromptTemplate(key as keyof typeof PROMPT_TEMPLATES)}>
                        {key}
                      </Button>)}
                  </div>
                </div>
              </div>
              
              {/* Generate Button */}
              <div className="lg:col-span-2">
                <Separator className="mb-4" />
                <Button onClick={handleGenerate} disabled={isGenerating || !generationForm.topic.trim()} className="w-full" size="lg">
                  <Zap className="h-4 w-4 mr-2" />
                  {isGenerating ? 'Generating eBook...' : 'Generate eBook with AI'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Humanize Button */}
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full bg-[rgb(13,118,222)]">
              <Wand2 className="h-4 w-4 mr-2" />
              Humanize Text
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Humanize Content
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Improve your text to make it more natural, engaging, and human-like.
              </p>
              
              <div className="space-y-3">
                {Object.entries(humanizeOptions).map(([key, value]) => <div key={key} className="flex items-center space-x-2">
                    <Checkbox id={key} checked={value} onCheckedChange={checked => setHumanizeOptions(prev => ({
                  ...prev,
                  [key]: !!checked
                }))} />
                    <Label htmlFor={key} className="text-sm">
                      {key === 'improveReadability' && 'Improve readability'}
                      {key === 'enhanceFlow' && 'Enhance flow and rhythm'}
                      {key === 'addTransitions' && 'Add smooth transitions'}
                      {key === 'improveClarity' && 'Improve clarity'}
                      {key === 'makeConversational' && 'Make more conversational'}
                    </Label>
                  </div>)}
              </div>

              <Button onClick={handleHumanize} disabled={isHumanizing} className="w-full">
                {isHumanizing ? 'Humanizing...' : 'Humanize Current Page'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Separator />

        {/* eBook Templates */}
        <Collapsible open={templatesExpanded} onOpenChange={setTemplatesExpanded}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0 h-auto">
              <div className="flex items-center gap-2">
                <Layout className="h-4 w-4" />
                <span className="font-medium">eBook Templates</span>
              </div>
              {templatesExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-3 mt-3">
            {Object.entries(groupedTemplates).map(([category, templates]) => <div key={category} className="space-y-2">
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  {category}
                </h4>
                {templates.map(template => <Card key={template.id} className="p-3 hover:shadow-sm transition-shadow">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h5 className="font-medium text-sm">{template.name}</h5>
                        <Button variant="outline" size="sm" onClick={() => applyTemplate(template)} className="text-xs h-7">
                          Apply
                        </Button>
                      </div>
                      <p className="text-xs text-gray-600">{template.description}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">{template.preview}</span>
                        <div className="flex gap-1">
                          <div className="w-3 h-3 rounded border" style={{
                      backgroundColor: template.styles.backgroundColor
                    }} />
                          <div className="w-3 h-3 rounded border" style={{
                      backgroundColor: template.styles.textColor
                    }} />
                        </div>
                      </div>
                    </div>
                  </Card>)}
              </div>)}
          </CollapsibleContent>
        </Collapsible>

        <Separator />

        {/* Manual Styles */}
        <Collapsible open={stylesExpanded} onOpenChange={setStylesExpanded}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0 h-auto">
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                <span className="font-medium">Manual Styles</span>
              </div>
              {stylesExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 mt-3">
            {/* Background Color */}
            <div>
              <Label className="text-xs text-gray-600">Background Color</Label>
              <Input type="color" value={currentPage.styles?.backgroundColor || '#ffffff'} onChange={e => updatePageStyles(currentPage.id, {
              backgroundColor: e.target.value
            })} className="w-full h-8 mt-1" />
            </div>

            {/* Text Color */}
            <div>
              <Label className="text-xs text-gray-600">Text Color</Label>
              <Input type="color" value={currentPage.styles?.textColor || '#000000'} onChange={e => updatePageStyles(currentPage.id, {
              textColor: e.target.value
            })} className="w-full h-8 mt-1" />
            </div>

            {/* Font Size */}
            <div>
              <Label className="text-xs text-gray-600">Font Size: {currentPage.styles?.fontSize || 16}px</Label>
              <Slider value={[currentPage.styles?.fontSize || 16]} onValueChange={([value]) => updatePageStyles(currentPage.id, {
              fontSize: value
            })} min={8} max={24} step={1} className="mt-2" />
            </div>

            {/* Line Height */}
            <div>
              <Label className="text-xs text-gray-600">Line Height: {currentPage.styles?.lineHeight || 1.6}</Label>
              <Slider value={[currentPage.styles?.lineHeight || 1.6]} onValueChange={([value]) => updatePageStyles(currentPage.id, {
              lineHeight: value
            })} min={1.0} max={3.0} step={0.1} className="mt-2" />
            </div>

            {/* Margins */}
            <div>
              <Label className="text-xs text-gray-600 mb-2 block">Margins (px)</Label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs">Top</Label>
                  <Input type="number" value={currentPage.styles?.margins?.top || 40} onChange={e => updatePageStyles(currentPage.id, {
                  margins: {
                    ...(currentPage.styles?.margins || {
                      top: 40,
                      right: 40,
                      bottom: 40,
                      left: 40
                    }),
                    top: parseInt(e.target.value) || 0
                  }
                })} className="text-xs h-8" />
                </div>
                <div>
                  <Label className="text-xs">Right</Label>
                  <Input type="number" value={currentPage.styles?.margins?.right || 40} onChange={e => updatePageStyles(currentPage.id, {
                  margins: {
                    ...(currentPage.styles?.margins || {
                      top: 40,
                      right: 40,
                      bottom: 40,
                      left: 40
                    }),
                    right: parseInt(e.target.value) || 0
                  }
                })} className="text-xs h-8" />
                </div>
                <div>
                  <Label className="text-xs">Bottom</Label>
                  <Input type="number" value={currentPage.styles?.margins?.bottom || 40} onChange={e => updatePageStyles(currentPage.id, {
                  margins: {
                    ...(currentPage.styles?.margins || {
                      top: 40,
                      right: 40,
                      bottom: 40,
                      left: 40
                    }),
                    bottom: parseInt(e.target.value) || 0
                  }
                })} className="text-xs h-8" />
                </div>
                <div>
                  <Label className="text-xs">Left</Label>
                  <Input type="number" value={currentPage.styles?.margins?.left || 40} onChange={e => updatePageStyles(currentPage.id, {
                  margins: {
                    ...(currentPage.styles?.margins || {
                      top: 40,
                      right: 40,
                      bottom: 40,
                      left: 40
                    }),
                    left: parseInt(e.target.value) || 0
                  }
                })} className="text-xs h-8" />
                </div>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Current Page Info */}
        <Card className="bg-gray-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Current Page
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">Page</span>
              <Badge variant="secondary">{state.currentPage + 1} of {state.pages.length}</Badge>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">Template</span>
              <span className="font-medium">{currentPage.styles?.template || 'single-column'}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">Elements</span>
              <Badge variant="secondary">{currentPage.elements?.length || 0}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>;
}