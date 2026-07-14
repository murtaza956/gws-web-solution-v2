import { AdminLayout } from "@/components/AdminLayout";
import { UploadField } from "@/components/UploadField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  useListPortfolioProjects, 
  useCreatePortfolioProject, 
  useUpdatePortfolioProject, 
  useDeletePortfolioProject 
} from "@workspace/api-client-react";
import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, X, Check, Save } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListPortfolioProjectsQueryKey } from "@workspace/api-client-react";

const projectSchema = z.object({
  name: z.string().min(1, "Name required"),
  domain: z.string().min(1, "Domain required"),
  liveUrl: z.string().url("Must be valid URL"),
  screenshotUrl: z.string().min(1, "Screenshot required"),
  category: z.string().min(1, "Category required"),
  description: z.string().optional(),
  featured: z.boolean().default(false),
  sortOrder: z.coerce.number().default(0)
});

type ProjectValues = z.infer<typeof projectSchema>;

export function AdminPortfolio() {
  const { data: projects, isLoading } = useListPortfolioProjects();
  const createProject = useCreatePortfolioProject();
  const updateProject = useUpdatePortfolioProject();
  const deleteProject = useDeletePortfolioProject();
  const queryClient = useQueryClient();

  const [editingId, setEditingId] = useState<number | "new" | null>(null);

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<ProjectValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: { featured: false, sortOrder: 0 }
  });

  const screenshotUrl = watch("screenshotUrl");

  const startEdit = (project: any) => {
    reset({
      name: project.name,
      domain: project.domain,
      liveUrl: project.liveUrl,
      screenshotUrl: project.screenshotUrl,
      category: project.category,
      description: project.description || "",
      featured: project.featured,
      sortOrder: project.sortOrder
    });
    setEditingId(project.id);
  };

  const startNew = () => {
    reset({ name: "", domain: "", liveUrl: "", screenshotUrl: "", category: "", description: "", featured: false, sortOrder: 0 });
    setEditingId("new");
  };

  const onSubmit = async (data: ProjectValues) => {
    try {
      if (editingId === "new") {
        await createProject.mutateAsync({ data });
      } else if (editingId) {
        await updateProject.mutateAsync({ id: editingId, data });
      }
      queryClient.invalidateQueries({ queryKey: getListPortfolioProjectsQueryKey() });
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert("Error saving project");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this project?")) {
      await deleteProject.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListPortfolioProjectsQueryKey() });
    }
  };

  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">Portfolio Projects</h1>
            <p className="text-muted-foreground">Manage the work displayed on the public site.</p>
          </div>
          {editingId === null && (
            <button 
              onClick={startNew}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90"
            >
              <Plus className="w-4 h-4" /> Add Project
            </button>
          )}
        </div>

        {editingId !== null ? (
          <div className="bg-card border border-border rounded-3xl p-8 shadow-lg mb-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex justify-between items-center mb-6 border-b border-border pb-4">
              <h2 className="text-xl font-display font-bold">{editingId === "new" ? "New Project" : "Edit Project"}</h2>
              <button onClick={() => setEditingId(null)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Project Name</label>
                  <input {...register("name")} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
                  {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Domain (e.g. example.com)</label>
                  <input {...register("domain")} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
                  {errors.domain && <p className="text-xs text-destructive">{errors.domain.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Live URL</label>
                  <input {...register("liveUrl")} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
                  {errors.liveUrl && <p className="text-xs text-destructive">{errors.liveUrl.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <input {...register("category")} className="w-full px-3 py-2 rounded-lg border border-border bg-background" placeholder="E-commerce, SaaS, etc." />
                  {errors.category && <p className="text-xs text-destructive">{errors.category.message}</p>}
                </div>
              </div>

              <UploadField 
                label="Screenshot Image" 
                value={screenshotUrl} 
                onChange={(url) => setValue("screenshotUrl", url, { shouldValidate: true })} 
              />
              {errors.screenshotUrl && <p className="text-xs text-destructive">{errors.screenshotUrl.message}</p>}

              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <textarea {...register("description")} rows={3} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
              </div>

              <div className="flex items-center gap-6 p-4 bg-muted rounded-xl">
                <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input type="checkbox" {...register("featured")} className="w-4 h-4 rounded border-border text-primary" />
                  Featured (show larger/first)
                </label>
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium">Sort Order:</label>
                  <input type="number" {...register("sortOrder")} className="w-20 px-2 py-1 rounded border border-border bg-background text-sm" />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setEditingId(null)} className="px-4 py-2 text-muted-foreground hover:bg-muted rounded-lg font-medium">
                  Cancel
                </button>
                <button type="submit" disabled={createProject.isPending || updateProject.isPending} className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Project
                </button>
              </div>
            </form>
          </div>
        ) : null}

        <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground">Loading...</div>
          ) : projects?.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">
              No projects yet. Click "Add Project" to get started.
            </div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-6 py-4">Project</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4 text-center">Featured</th>
                  <th className="px-6 py-4 text-center">Order</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {projects?.sort((a,b) => a.sortOrder - b.sortOrder).map(p => (
                  <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded border border-border bg-muted overflow-hidden shrink-0">
                          <img src={`${baseUrl}/api${p.screenshotUrl}`} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">{p.name}</div>
                          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline">{p.domain}</a>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">{p.category}</td>
                    <td className="px-6 py-4 text-center">
                      {p.featured && <Check className="w-4 h-4 text-green-500 mx-auto" />}
                    </td>
                    <td className="px-6 py-4 text-center">{p.sortOrder}</td>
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
