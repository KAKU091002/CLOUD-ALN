import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { MediaUploader } from '@/components/MediaUploader';
import { 
  ArrowLeft, 
  Save, 
  Download, 
  Sun, 
  Moon, 
  Loader2,
  FileText,
  ImagePlus,
  Check,
  Eye,
  Edit3
} from 'lucide-react';

export default function DocumentEditor() {
  const { id } = useParams<{ id: string }>();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showMediaUploader, setShowMediaUploader] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { toast } = useToast();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user && id) {
      fetchDocument();
    }
  }, [user, id]);

  const fetchDocument = async () => {
    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setTitle(data.title);
      setContent(data.content || '');
    } catch (error: any) {
      toast({
        title: 'Document not found',
        description: 'The document you are looking for does not exist.',
        variant: 'destructive',
      });
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const saveDocument = useCallback(async () => {
    if (!id) return;
    setSaving(true);
    setSaved(false);

    try {
      const { error } = await supabase
        .from('documents')
        .update({ title, content })
        .eq('id', id);

      if (error) throw error;
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error: any) {
      toast({
        title: 'Error saving document',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setSaving(false);
    }
  }, [id, title, content, toast]);

  // Auto-save with debounce
  useEffect(() => {
    if (!loading && id) {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      saveTimeoutRef.current = setTimeout(saveDocument, 1500);
    }
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [title, content, loading, id]);

  const downloadDocument = () => {
    const blob = new Blob([`# ${title}\n\n${content}`], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({
      title: 'Document downloaded',
      description: 'Your document has been saved as a Markdown file.',
    });
  };

  const handleMediaInsert = (url: string, type: 'image' | 'file', fileName: string) => {
    const insertion = type === 'image' 
      ? `![${fileName}](${url})\n` 
      : `[${fileName}](${url})\n`;
    
    if (textareaRef.current) {
      const start = textareaRef.current.selectionStart;
      const end = textareaRef.current.selectionEnd;
      const newContent = content.slice(0, start) + insertion + content.slice(end);
      setContent(newContent);
    } else {
      setContent(prev => prev + '\n' + insertion);
    }
    setShowMediaUploader(false);
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/dashboard')}
                className="rounded-xl"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <FileText className="w-4 h-4 text-primary-foreground" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {saving ? (
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </div>
              ) : saved ? (
                <div className="flex items-center gap-2 text-accent text-sm">
                  <Check className="w-4 h-4" />
                  Saved
                </div>
              ) : null}
              <Button
                variant={isPreview ? "default" : "ghost"}
                size="icon"
                onClick={() => setIsPreview(!isPreview)}
                className="rounded-xl"
                title={isPreview ? "Edit mode" : "Preview mode"}
              >
                {isPreview ? <Edit3 className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowMediaUploader(true)}
                className="rounded-xl"
              >
                <ImagePlus className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={downloadDocument}
                className="rounded-xl"
              >
                <Download className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-xl"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </Button>
              <Button
                onClick={saveDocument}
                disabled={saving}
                size="sm"
                className="gap-2 rounded-xl"
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                Save
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Editor */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-fade-in">
          <Input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Untitled Document"
            className="text-3xl font-bold border-none shadow-none p-0 h-auto mb-6 focus-visible:ring-0 bg-transparent placeholder:text-muted-foreground/50"
          />
          {isPreview ? (
            <div className="prose prose-lg dark:prose-invert max-w-none min-h-[calc(100vh-250px)]">
              <ReactMarkdown
                components={{
                  img: ({ src, alt }) => (
                    <img
                      src={src}
                      alt={alt || ''}
                      className="max-w-full h-auto rounded-lg shadow-md my-4"
                      loading="lazy"
                    />
                  ),
                  a: ({ href, children }) => (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {children}
                    </a>
                  ),
                }}
              >
                {content || '*No content yet. Switch to edit mode to start writing.*'}
              </ReactMarkdown>
            </div>
          ) : (
            <Textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start writing your document..."
              className="min-h-[calc(100vh-250px)] border-none shadow-none p-0 resize-none focus-visible:ring-0 bg-transparent text-lg leading-relaxed placeholder:text-muted-foreground/50"
            />
          )}
        </div>
      </main>

      {/* Media Uploader Modal */}
      {showMediaUploader && (
        <MediaUploader
          onClose={() => setShowMediaUploader(false)}
          onInsert={handleMediaInsert}
        />
      )}
    </div>
  );
}
