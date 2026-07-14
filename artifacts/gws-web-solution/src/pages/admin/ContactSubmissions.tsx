import { AdminLayout } from "@/components/AdminLayout";
import { 
  useListContactSubmissions, 
  useUpdateContactSubmission, 
  useDeleteContactSubmission 
} from "@workspace/api-client-react";
import { Trash2, CheckCircle2, Circle, Mail } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListContactSubmissionsQueryKey } from "@workspace/api-client-react";

export function AdminContactSubmissions() {
  const { data: contacts, isLoading } = useListContactSubmissions();
  const updateContact = useUpdateContactSubmission();
  const deleteContact = useDeleteContactSubmission();
  const queryClient = useQueryClient();

  const toggleRead = async (id: number, currentStatus: string) => {
    const newStatus = currentStatus === "unread" ? "read" : "unread";
    await updateContact.mutateAsync({ id, data: { status: newStatus } });
    queryClient.setQueryData(getListContactSubmissionsQueryKey(), (old: any) => {
      if (!old) return old;
      return old.map((c: any) => c.id === id ? { ...c, status: newStatus } : c);
    });
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this submission?")) {
      await deleteContact.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListContactSubmissionsQueryKey() });
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-primary mb-2">Form Submissions</h1>
          <p className="text-muted-foreground">Inquiries from the public site contact form.</p>
        </div>

        <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground">Loading...</div>
          ) : contacts?.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground flex flex-col items-center">
              <Mail className="w-12 h-12 mb-4 opacity-20" />
              <p>No contact submissions yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {contacts?.map(c => (
                <div key={c.id} className={`p-6 transition-colors ${c.status === 'unread' ? 'bg-accent/5' : 'bg-transparent'}`}>
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-lg text-foreground">{c.name}</h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                          {c.serviceCategory}
                        </span>
                        {c.status === "unread" && (
                          <span className="px-2 py-0.5 rounded-full bg-accent/20 text-accent text-xs font-bold uppercase tracking-wider">
                            New
                          </span>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4 font-mono">
                        <a href={`mailto:${c.email}`} className="hover:text-primary transition-colors">{c.email}</a>
                        {c.phone && <span>{c.phone}</span>}
                        <span>{new Date(c.createdAt).toLocaleString()}</span>
                      </div>
                      
                      <div className="text-foreground/80 bg-background border border-border rounded-xl p-4 text-sm whitespace-pre-wrap">
                        {c.message}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 shrink-0 md:flex-col md:items-end">
                      <button 
                        onClick={() => toggleRead(c.id, c.status)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          c.status === 'unread' 
                            ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                            : 'bg-muted text-foreground hover:bg-muted/80'
                        }`}
                      >
                        {c.status === 'unread' ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                        {c.status === 'unread' ? 'Mark Read' : 'Mark Unread'}
                      </button>
                      <button 
                        onClick={() => handleDelete(c.id)}
                        className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
