import { AdminLayout } from "@/components/AdminLayout";
import { UploadField } from "@/components/UploadField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  useListBlogPosts, 
  useCreateBlogPost, 
  useUpdateBlogPost, 
  useDeleteBlogPost 
} from "@workspace/api-client-react";
import { useState } from "react";
import { Plus, Edit2, Trash2, X, Save } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListBlogPostsQueryKey } from "@workspace/api-client-react";
import { services } from "@/lib/services";

const blogSchema = z.object({
  title: z.string().min(1, "Title required"),
  category: z.string().min(1, "Category required"),
  excerpt: z.string().min(1, "Excerpt required"),
  content: z.string().min(1, "Content required"),
  imageUrl: z.string().optional(),
  imageAlt: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  seoKeywords: z.string().optional(),
  published: z.boolean().default(false)
});

type BlogValues = z.infer<typeof blogSchema>;

export function AdminBlogPosts() {
  const { data: posts, isLoading } = useListBlogPosts();
  const createPost = useCreateBlogPost();
  const updatePost = useUpdateBlogPost();
  const deletePost = useDeleteBlogPost();
  const queryClient = useQueryClient();

  const [editingId, setEditingId] = useState<number | "new" | null>(null);

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<BlogValues>({
    resolver: zodResolver(blogSchema),
    defaultValues: { published: false }
  });

  const imageUrl = watch("imageUrl");

  const startEdit = (post: any) => {
    reset({
      title: post.title,
      category: post.category,
      excerpt: post.excerpt,
      content: post.content,
      imageUrl: post.imageUrl || "",
      imageAlt: post.imageAlt || "",
      seoTitle: post.seoTitle || "",
      seoDescription: post.seoDescription || "",
      seoKeywords: post.seoKeywords || "",
      published: post.published
    });
    setEditingId(post.id);
  };

  const startNew = () => {
    reset({ title: "", category: services[0].title, excerpt: "", content: "", imageUrl: "", imageAlt: "", seoTitle: "", seoDescription: "", seoKeywords: "", published: false });
    setEditingId("new");
  };

  const onSubmit = async (data: BlogValues) => {
    try {
      // Ensure SEO fields fall back to main content if empty
      const payload = {
        ...data,
        seoTitle: data.seoTitle || data.title,
        seoDescription: data.seoDescription || data.excerpt,
        seoKeywords: data.seoKeywords || data.category
      };

      if (editingId === "new") {
        await createPost.mutateAsync({ data: payload });
      } else if (editingId) {
        await updatePost.mutateAsync({ id: editingId, data: payload });
      }
      queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey() });
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert("Error saving post");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this post?")) {
      await deletePost.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey() });
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">Blog & Insights</h1>
            <p className="text-muted-foreground">Manage articles for the public site.</p>
          </div>
          {editingId === null && (
            <button 
              onClick={startNew}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90"
            >
              <Plus className="w-4 h-4" /> New Article
            </button>
          )}
        </div>

        {editingId !== null ? (
          <div className="bg-card border border-border rounded-3xl p-8 shadow-lg mb-8">
            <div className="flex justify-between items-center mb-6 border-b border-border pb-4">
              <h2 className="text-xl font-display font-bold">{editingId === "new" ? "New Article" : "Edit Article"}</h2>
              <button onClick={() => setEditingId(null)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Title</label>
                  <input {...register("title")} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
                  {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <select {...register("category")} className="w-full px-3 py-2 rounded-lg border border-border bg-background">
                    {services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                  </select>
                  {errors.category && <p className="text-xs text-destructive">{errors.category.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Short Excerpt (shows in cards)</label>
                <textarea {...register("excerpt")} rows={2} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
                {errors.excerpt && <p className="text-xs text-destructive">{errors.excerpt.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Full Content (Markdown supported)</label>
                <textarea {...register("content")} rows={12} className="w-full px-3 py-2 rounded-lg border border-border bg-background font-mono text-sm" />
                {errors.content && <p className="text-xs text-destructive">{errors.content.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-border pt-6">
                <UploadField 
                  label="Featured Image" 
                  value={imageUrl} 
                  onChange={(url) => setValue("imageUrl", url)} 
                />
                <div className="space-y-2">
                  <label className="text-sm font-medium">Image Alt Text (SEO)</label>
                  <input {...register("imageAlt")} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="text-sm font-bold text-foreground mb-4">SEO Overrides (Optional)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">SEO Title</label>
                    <input {...register("seoTitle")} className="w-full px-3 py-2 rounded-lg border border-border bg-background" placeholder="Defaults to post title" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">SEO Keywords</label>
                    <input {...register("seoKeywords")} className="w-full px-3 py-2 rounded-lg border border-border bg-background" placeholder="Comma separated" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium">SEO Description</label>
                    <textarea {...register("seoDescription")} rows={2} className="w-full px-3 py-2 rounded-lg border border-border bg-background" placeholder="Defaults to excerpt" />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 p-4 bg-muted rounded-xl border-t border-border">
                <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input type="checkbox" {...register("published")} className="w-5 h-5 rounded border-border text-primary" />
                  Published (Visible on site)
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setEditingId(null)} className="px-4 py-2 text-muted-foreground hover:bg-muted rounded-lg font-medium">
                  Cancel
                </button>
                <button type="submit" disabled={createPost.isPending || updatePost.isPending} className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Article
                </button>
              </div>
            </form>
          </div>
        ) : null}

        <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground">Loading...</div>
          ) : posts?.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">
              No articles yet. Click "New Article" to get started.
            </div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {posts?.map(p => (
                  <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium">{p.title}</td>
                    <td className="px-6 py-4">{p.category}</td>
                    <td className="px-6 py-4">
                      {p.published ? (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-xs font-semibold">Published</span>
                      ) : (
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-md text-xs font-semibold">Draft</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{new Date(p.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => startEdit(p)} className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-md hover:bg-muted">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(p.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-md hover:bg-destructive/10">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
