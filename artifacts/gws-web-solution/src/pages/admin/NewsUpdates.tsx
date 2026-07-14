import { AdminLayout } from "@/components/AdminLayout";
import { UploadField } from "@/components/UploadField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  useListNewsUpdates, 
  useCreateNewsUpdate, 
  useUpdateNewsUpdate, 
  useDeleteNewsUpdate 
} from "@workspace/api-client-react";
import { useState } from "react";
import { Plus, Edit2, Trash2, X, Save } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListNewsUpdatesQueryKey } from "@workspace/api-client-react";

const newsSchema = z.object({
  title: z.string().min(1, "Title required"),
  content: z.string().min(1, "Content required"),
  imageUrl: z.string().optional()
});

type NewsValues = z.infer<typeof newsSchema>;

export function AdminNewsUpdates() {
  const { data: news, isLoading } = useListNewsUpdates();
  const createNews = useCreateNewsUpdate();
  const updateNews = useUpdateNewsUpdate();
  const deleteNews = useDeleteNewsUpdate();
  const queryClient = useQueryClient();

  const [editingId, setEditingId] = useState<number | "new" | null>(null);

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<NewsValues>({
    resolver: zodResolver(newsSchema)
  });

  const imageUrl = watch("imageUrl");

  const startEdit = (item: any) => {
    reset({
      title: item.title,
      content: item.content,
      imageUrl: item.imageUrl || ""
    });
    setEditingId(item.id);
  };

  const startNew = () => {
    reset({ title: "", content: "", imageUrl: "" });
    setEditingId("new");
  };

  const onSubmit = async (data: NewsValues) => {
    try {
      if (editingId === "new") {
        await createNews.mutateAsync({ data });
      } else if (editingId) {
        await updateNews.mutateAsync({ id: editingId, data });
      }
      queryClient.invalidateQueries({ queryKey: getListNewsUpdatesQueryKey() });
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert("Error saving news");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this update?")) {
      await deleteNews.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListNewsUpdatesQueryKey() });
    }
  };

  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">News & Updates</h1>
            <p className="text-muted-foreground">Short announcements displayed on the homepage.</p>
          </div>
          {editingId === null && (
            <button 
              onClick={startNew}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90"
            >
              <Plus className="w-4 h-4" /> Add Update
            </button>
          )}
        </div>

        {editingId !== null ? (
          <div className="bg-card border border-border rounded-3xl p-8 shadow-lg mb-8">
            <div className="flex justify-between items-center mb-6 border-b border-border pb-4">
              <h2 className="text-xl font-display font-bold">{editingId === "new" ? "New Update" : "Edit Update"}</h2>
              <button onClick={() => setEditingId(null)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <input {...register("title")} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
                {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Content</label>
                <textarea {...register("content")} rows={4} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
                {errors.content && <p className="text-xs text-destructive">{errors.content.message}</p>}
              </div>

              <UploadField 
                label="Image (Optional)" 
                value={imageUrl} 
                onChange={(url) => setValue("imageUrl", url)} 
              />

              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setEditingId(null)} className="px-4 py-2 text-muted-foreground hover:bg-muted rounded-lg font-medium">
                  Cancel
                </button>
                <button type="submit" disabled={createNews.isPending || updateNews.isPending} className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Update
                </button>
              </div>
            </form>
          </div>
        ) : null}

        <div className="space-y-4">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground">Loading...</div>
          ) : news?.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground bg-card border border-border rounded-3xl">
              No news updates yet.
            </div>
          ) : (
            news?.map(item => (
              <div key={item.id} className="bg-card border border-border rounded-2xl p-6 flex items-start gap-6 group hover:border-primary/30 transition-colors">
                {item.imageUrl && (
                  <div className="w-24 h-24 rounded-xl border border-border bg-muted overflow-hidden shrink-0 hidden sm:block">
                    <img src={`${baseUrl}/api${item.imageUrl}`} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-mono text-muted-foreground mb-1">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2 truncate">{item.title}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">{item.content}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => startEdit(item)} className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-md hover:bg-muted opacity-0 group-hover:opacity-100 focus:opacity-100">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-md hover:bg-destructive/10 opacity-0 group-hover:opacity-100 focus:opacity-100">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
