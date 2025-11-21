import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Download, FileText, BookOpen, Smartphone, Monitor, Settings, Palette, Layout, Type, Eye } from 'lucide-react';
import { useEditor } from '@/contexts/EditorContext';
import { ExportOptions } from '@/types/editor';
export function ExportPanel() {
  const {
    state
  } = useEditor();
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    format: 'pdf',
    includeStyles: true,
    pageSize: 'Kindle',
    margins: {
      top: 40,
      right: 40,
      bottom: 40,
      left: 40
    }
  });
  const [isExporting, setIsExporting] = useState(false);
  const handleExport = async () => {
    setIsExporting(true);
    try {
      // Check if we have generated eBook content
      if (!state.generatedEBook) {
        alert('⚠️ Please generate an eBook first before exporting!');
        setIsExporting(false);
        return;
      }

      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 2000));
      if (exportOptions.format === 'html') {
        await exportAsHTML();
      } else if (exportOptions.format === 'epub') {
        await exportAsEPUB();
      } else if (exportOptions.format === 'pdf') {
        await exportAsPDF();
      } else if (exportOptions.format === 'docx') {
        await exportAsDOCX();
      } else if (exportOptions.format === 'txt') {
        await exportAsText();
      }
      alert(`✅ eBook exported successfully as ${exportOptions.format.toUpperCase()}!`);
    } catch (error) {
      console.error('Export failed:', error);
      alert('❌ Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };
  const exportAsHTML = async () => {
    const {
      generatedEBook
    } = state;
    if (!generatedEBook) return;

    // Create complete HTML document
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${generatedEBook.title}</title>
    <style>
        body {
            font-family: 'Georgia', serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
            color: #333;
        }
        h1 {
            color: #2c3e50;
            border-bottom: 3px solid #3498db;
            padding-bottom: 10px;
        }
        h2 {
            color: #34495e;
            margin-top: 30px;
        }
        .chapter {
            page-break-before: always;
            margin-bottom: 50px;
        }
        .toc {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin: 30px 0;
        }
        .toc ul {
            list-style: none;
            padding: 0;
        }
        .toc li {
            margin: 10px 0;
            padding: 5px 0;
            border-bottom: 1px dotted #ddd;
        }
        blockquote {
            border-left: 4px solid #3498db;
            margin: 20px 0;
            padding: 10px 20px;
            background: #f8f9fa;
            font-style: italic;
        }
        .metadata {
            text-align: center;
            margin-bottom: 50px;
            padding: 30px;
            background: #f8f9fa;
            border-radius: 8px;
        }
    </style>
</head>
<body>
    <div class="metadata">
        <h1>${generatedEBook.title}</h1>
        ${generatedEBook.subtitle ? `<h2>${generatedEBook.subtitle}</h2>` : ''}
        <p><strong>Author:</strong> ${generatedEBook.author}</p>
        <p><strong>Generated:</strong> ${new Date(generatedEBook.createdAt).toLocaleDateString()}</p>
    </div>

    <div class="toc">
        <h2>Table of Contents</h2>
        <ul>
            <li><a href="#introduction">Introduction</a></li>
            ${generatedEBook.tableOfContents.map(chapter => `<li><a href="#chapter-${chapter.number}">Chapter ${chapter.number}: ${chapter.title}</a></li>`).join('')}
        </ul>
    </div>

    <div class="chapter" id="introduction">
        ${generatedEBook.introduction}
    </div>

    ${generatedEBook.chapters.filter(ch => ch.status === 'completed').map(chapter => `<div class="chapter" id="chapter-${chapter.number}">
        ${chapter.content}
        <p><em>Word count: ${chapter.wordCount} words</em></p>
      </div>`).join('')}

    <div class="chapter">
        <h1>About This eBook</h1>
        <p>This eBook was generated using AI technology with the following settings:</p>
        <ul>
            <li><strong>Topic:</strong> ${generatedEBook.generationSettings.topic}</li>
            <li><strong>Target Audience:</strong> ${generatedEBook.generationSettings.audience}</li>
            <li><strong>Tone:</strong> ${generatedEBook.generationSettings.tone}</li>
            <li><strong>AI Provider:</strong> ${generatedEBook.generationSettings.aiProvider}</li>
            <li><strong>AI Model:</strong> ${generatedEBook.generationSettings.aiModel}</li>
        </ul>
    </div>
</body>
</html>`;
    downloadFile(htmlContent, `${sanitizeFilename(generatedEBook.title)}.html`, 'text/html');
  };
  const exportAsText = async () => {
    const {
      generatedEBook
    } = state;
    if (!generatedEBook) return;
    let textContent = `${generatedEBook.title}\n`;
    if (generatedEBook.subtitle) {
      textContent += `${generatedEBook.subtitle}\n`;
    }
    textContent += `Author: ${generatedEBook.author}\n`;
    textContent += `Generated: ${new Date(generatedEBook.createdAt).toLocaleDateString()}\n\n`;
    textContent += `TABLE OF CONTENTS\n${'='.repeat(50)}\n`;
    textContent += `Introduction\n`;
    generatedEBook.tableOfContents.forEach(chapter => {
      textContent += `Chapter ${chapter.number}: ${chapter.title}\n`;
    });
    textContent += `\n`;

    // Add introduction
    textContent += `INTRODUCTION\n${'='.repeat(50)}\n`;
    textContent += stripHTML(generatedEBook.introduction) + `\n\n`;

    // Add completed chapters
    generatedEBook.chapters.filter(ch => ch.status === 'completed').forEach(chapter => {
      textContent += `CHAPTER ${chapter.number}: ${chapter.title.toUpperCase()}\n`;
      textContent += `${'='.repeat(50)}\n`;
      textContent += stripHTML(chapter.content) + `\n\n`;
      textContent += `Word count: ${chapter.wordCount} words\n\n`;
    });
    downloadFile(textContent, `${sanitizeFilename(generatedEBook.title)}.txt`, 'text/plain');
  };
  const exportAsPDF = async () => {
    // For PDF export, we'll create an HTML version and suggest using browser print
    await exportAsHTML();
    alert('📄 HTML file downloaded! To create a PDF:\n1. Open the HTML file in your browser\n2. Press Ctrl+P (or Cmd+P on Mac)\n3. Select "Save as PDF" as destination\n4. Adjust settings and save');
  };
  const exportAsEPUB = async () => {
    // For EPUB, we'll create a structured HTML and provide instructions
    await exportAsHTML();
    alert('📚 HTML file downloaded! To create an EPUB:\n1. Use tools like Calibre (free)\n2. Import the HTML file\n3. Convert to EPUB format\n4. Customize metadata and cover if needed');
  };
  const exportAsDOCX = async () => {
    // For DOCX, we'll create a rich text version
    await exportAsText();
    alert('📝 Text file downloaded! To create a DOCX:\n1. Open the text file\n2. Copy content to Microsoft Word\n3. Apply formatting and styles\n4. Save as DOCX format');
  };
  const stripHTML = (html: string): string => {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || '';
  };
  const sanitizeFilename = (filename: string): string => {
    return filename.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  };
  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], {
      type: mimeType
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const handlePreview = () => {
    if (!state.generatedEBook) {
      alert('⚠️ Please generate an eBook first before previewing!');
      return;
    }

    // Create preview window
    const previewWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes');
    if (!previewWindow) {
      alert('❌ Please allow popups to preview the eBook');
      return;
    }
    const {
      generatedEBook
    } = state;
    const previewHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Preview: ${generatedEBook.title}</title>
    <style>
        body { font-family: 'Georgia', serif; line-height: 1.6; max-width: 700px; margin: 0 auto; padding: 20px; color: #333; background: #f9f9f9; }
        .container { background: white; padding: 40px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; }
        h2 { color: #34495e; margin-top: 30px; }
        .chapter { margin-bottom: 40px; padding-bottom: 20px; border-bottom: 1px solid #eee; }
        .toc { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .toc ul { list-style: none; padding: 0; }
        .toc li { margin: 8px 0; padding: 5px 0; border-bottom: 1px dotted #ddd; }
        blockquote { border-left: 4px solid #3498db; margin: 20px 0; padding: 10px 20px; background: #f8f9fa; font-style: italic; }
        .metadata { text-align: center; margin-bottom: 40px; padding: 20px; background: #f8f9fa; border-radius: 8px; }
        .preview-header { background: #3498db; color: white; padding: 10px; text-align: center; margin: -40px -40px 30px -40px; border-radius: 8px 8px 0 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="preview-header">
            <h3 style="margin: 0; color: white;">📖 eBook Preview</h3>
        </div>
        
        <div class="metadata">
            <h1>${generatedEBook.title}</h1>
            ${generatedEBook.subtitle ? `<h2 style="color: #7f8c8d;">${generatedEBook.subtitle}</h2>` : ''}
            <p><strong>Author:</strong> ${generatedEBook.author}</p>
            <p><strong>Generated:</strong> ${new Date(generatedEBook.createdAt).toLocaleDateString()}</p>
            <p><strong>Chapters:</strong> ${generatedEBook.tableOfContents.length} | <strong>Completed:</strong> ${generatedEBook.chapters.filter(ch => ch.status === 'completed').length}</p>
        </div>

        <div class="toc">
            <h2>📋 Table of Contents</h2>
            <ul>
                <li><strong>Introduction</strong></li>
                ${generatedEBook.tableOfContents.map(chapter => `<li><strong>Chapter ${chapter.number}:</strong> ${chapter.title}</li>`).join('')}
            </ul>
        </div>

        <div class="chapter">
            <h2>📖 Introduction</h2>
            ${generatedEBook.introduction}
        </div>

        ${generatedEBook.chapters.filter(ch => ch.status === 'completed').map(chapter => `<div class="chapter">
            <h2>📚 Chapter ${chapter.number}: ${chapter.title}</h2>
            ${chapter.content}
            <p style="text-align: right; color: #7f8c8d; font-size: 0.9em;"><em>📊 ${chapter.wordCount} words</em></p>
          </div>`).join('')}

        <div class="chapter">
            <h2>ℹ️ Generation Details</h2>
            <ul>
                <li><strong>Topic:</strong> ${generatedEBook.generationSettings.topic}</li>
                <li><strong>Target Audience:</strong> ${generatedEBook.generationSettings.audience}</li>
                <li><strong>Tone:</strong> ${generatedEBook.generationSettings.tone}</li>
                <li><strong>AI Provider:</strong> ${generatedEBook.generationSettings.aiProvider}</li>
                <li><strong>AI Model:</strong> ${generatedEBook.generationSettings.aiModel}</li>
            </ul>
        </div>
    </div>
</body>
</html>`;
    previewWindow.document.write(previewHTML);
    previewWindow.document.close();
  };
  const previewFormats = [{
    id: 'kindle',
    name: 'Kindle',
    icon: BookOpen,
    size: '6" × 9"'
  }, {
    id: 'tablet',
    name: 'Tablet',
    icon: Monitor,
    size: '8" × 10"'
  }, {
    id: 'mobile',
    name: 'Mobile',
    icon: Smartphone,
    size: '5" × 8"'
  }, {
    id: 'print',
    name: 'Print',
    icon: FileText,
    size: '8.5" × 11"'
  }];
  return <div className="w-80 bg-white border-l border-gray-200 h-full overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <h2 className="font-semibold text-gray-900 flex items-center gap-2">
          <Download className="h-5 w-5" />
          Export & Preview
        </h2>
      </div>

      <div className="p-4 space-y-6 bg-[rgb(0,0,0)]">
        {/* Export Format */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Export Format
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 pt-0 space-y-4 bg-[rgb(152,144,144)]">
            <div>
              <Label className="text-xs text-gray-600">File Format</Label>
              <Select value={exportOptions.format} onValueChange={(value: any) => setExportOptions(prev => ({
              ...prev,
              format: value
            }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="html">📄 HTML - Web format (recommended)</SelectItem>
                  <SelectItem value="txt">📝 Text - Plain text format</SelectItem>
                  <SelectItem value="pdf">📋 PDF - Print-ready format</SelectItem>
                  <SelectItem value="epub">📚 EPUB - eBook format</SelectItem>
                  <SelectItem value="docx">📄 DOCX - Word document</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs text-gray-600">Page Size</Label>
              <Select value={exportOptions.pageSize} onValueChange={(value: any) => setExportOptions(prev => ({
              ...prev,
              pageSize: value
            }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Kindle">Kindle (6" × 9")</SelectItem>
                  <SelectItem value="A4">A4 (8.27" × 11.7")</SelectItem>
                  <SelectItem value="US Letter">US Letter (8.5" × 11")</SelectItem>
                  <SelectItem value="Custom">Custom Size</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-gray-600">Margins (px)</Label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs">Top</Label>
                  <Input type="number" value={exportOptions.margins.top} onChange={e => setExportOptions(prev => ({
                  ...prev,
                  margins: {
                    ...prev.margins,
                    top: parseInt(e.target.value) || 0
                  }
                }))} className="text-xs" />
                </div>
                <div>
                  <Label className="text-xs">Right</Label>
                  <Input type="number" value={exportOptions.margins.right} onChange={e => setExportOptions(prev => ({
                  ...prev,
                  margins: {
                    ...prev.margins,
                    right: parseInt(e.target.value) || 0
                  }
                }))} className="text-xs" />
                </div>
                <div>
                  <Label className="text-xs">Bottom</Label>
                  <Input type="number" value={exportOptions.margins.bottom} onChange={e => setExportOptions(prev => ({
                  ...prev,
                  margins: {
                    ...prev.margins,
                    bottom: parseInt(e.target.value) || 0
                  }
                }))} className="text-xs" />
                </div>
                <div>
                  <Label className="text-xs">Left</Label>
                  <Input type="number" value={exportOptions.margins.left} onChange={e => setExportOptions(prev => ({
                  ...prev,
                  margins: {
                    ...prev.margins,
                    left: parseInt(e.target.value) || 0
                  }
                }))} className="text-xs" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preview Formats */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Monitor className="h-4 w-4" />
              Preview Formats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {previewFormats.map(format => {
            const IconComponent = format.icon;
            return <div key={format.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                  <div className="flex items-center gap-2">
                    <IconComponent className="h-4 w-4 text-gray-500" />
                    <div>
                      <div className="text-sm font-medium">{format.name}</div>
                      <div className="text-xs text-gray-500">{format.size}</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs">
                    Preview
                  </Button>
                </div>;
          })}
          </CardContent>
        </Card>

        {/* Document Stats */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Document Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Pages</span>
              <Badge variant="secondary">{state.pages.length}</Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Word Count</span>
              <Badge variant="secondary">
                {state.pages.reduce((total, page) => {
                const text = page.content.replace(/<[^>]*>/g, '');
                return total + text.split(/\s+/).filter(word => word.length > 0).length;
              }, 0)}
              </Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Images</span>
              <Badge variant="secondary">
                {state.pages.reduce((total, page) => total + page.elements.filter(el => el.type === 'image').length, 0)}
              </Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Elements</span>
              <Badge variant="secondary">
                {state.pages.reduce((total, page) => total + page.elements.length, 0)}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Current Page Style Info */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Palette className="h-4 w-4" />
              Current Page Style
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {state.pages[state.currentPage] && <>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Font Family</span>
                  <span className="font-medium">{state.pages[state.currentPage].styles.fontFamily}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Font Size</span>
                  <span className="font-medium">{state.pages[state.currentPage].styles.fontSize}px</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Line Height</span>
                  <span className="font-medium">{state.pages[state.currentPage].styles.lineHeight}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Background</span>
                  <div className="w-6 h-6 rounded border border-gray-300" style={{
                backgroundColor: state.pages[state.currentPage].styles.backgroundColor
              }} />
                </div>
              </>}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button onClick={handlePreview} variant="outline" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input hover:bg-accent hover:text-accent-foreground h-11 rounded-md px-8 w-full bg-[rgb(19,108,197)] text-[rgb(231,234,239)]" size="lg">
            <Eye className="h-4 w-4 mr-2" />
            Preview eBook
          </Button>
          
          <Button onClick={handleExport} disabled={isExporting} className="w-full" size="lg">
            <Download className="h-4 w-4 mr-2" />
            {isExporting ? 'Exporting...' : `Export as ${exportOptions.format.toUpperCase()}`}
          </Button>
        </div>
      </div>
    </div>;
}