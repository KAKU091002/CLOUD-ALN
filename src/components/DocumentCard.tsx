import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FileText, Trash2, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface DocumentCardProps {
  document: {
    id: string;
    title: string;
    content: string | null;
    updated_at: string;
  };
  viewMode: 'grid' | 'list';
  onDelete: (id: string) => void;
  style?: React.CSSProperties;
}

export function DocumentCard({ document, viewMode, onDelete, style }: DocumentCardProps) {
  const navigate = useNavigate();
  const preview = document.content?.slice(0, 120) || 'No content yet...';
  const updatedAt = formatDistanceToNow(new Date(document.updated_at), { addSuffix: true });

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this document?')) {
      onDelete(document.id);
    }
  };

  if (viewMode === 'list') {
    return (
      <div
        onClick={() => navigate(`/document/${document.id}`)}
        className="group flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-soft transition-all cursor-pointer animate-fade-in"
        style={style}
      >
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">{document.title}</h3>
          <p className="text-sm text-muted-foreground truncate">{preview}</p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {updatedAt}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            className="opacity-0 group-hover:opacity-100 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => navigate(`/document/${document.id}`)}
      className="group bg-card rounded-xl border border-border p-5 hover:border-primary/30 hover:shadow-soft transition-all cursor-pointer animate-fade-in"
      style={style}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all -mr-2 -mt-2"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
      <h3 className="font-semibold text-foreground mb-2 truncate">{document.title}</h3>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{preview}</p>
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <Clock className="w-3 h-3" />
        {updatedAt}
      </div>
    </div>
  );
}
