import { Button } from '@/components/ui/button';
import { FileText, Plus, Search, Loader2 } from 'lucide-react';

interface EmptyStateProps {
  hasDocuments: boolean;
  searchQuery: string;
  onCreateDocument: () => void;
  creating: boolean;
}

export function EmptyState({ hasDocuments, searchQuery, onCreateDocument, creating }: EmptyStateProps) {
  if (hasDocuments && searchQuery) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-6">
          <Search className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">No results found</h3>
        <p className="text-muted-foreground text-center max-w-md">
          No documents match "{searchQuery}". Try adjusting your search terms.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6 shadow-glow">
        <FileText className="w-10 h-10 text-primary-foreground" />
      </div>
      <h3 className="text-2xl font-bold text-foreground mb-2">Create your first document</h3>
      <p className="text-muted-foreground text-center max-w-md mb-8">
        Start writing, organizing, and managing your documents in the cloud. Your content is automatically saved and synced.
      </p>
      <Button 
        onClick={onCreateDocument}
        disabled={creating}
        size="lg"
        className="gap-2 rounded-xl shadow-soft"
      >
        {creating ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <Plus className="w-5 h-5" />
        )}
        Create Document
      </Button>
    </div>
  );
}
