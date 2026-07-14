import { AdminLayout } from "@/components/AdminLayout";
import { UploadField } from "@/components/UploadField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  useListVideoTestimonials, 
  useCreateVideoTestimonial, 
  useUpdateVideoTestimonial, 
  useDeleteVideoTestimonial 
} from "@workspace/api-client-react";
import { useState } from "react";
import { Plus, Edit2, Trash2, X, Save } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListVideoTestimonialsQueryKey } from "@workspace/api-client-react";

const videoSchema = z.object({
  clientName: z.string().min(1, "Name required"),
  clientCompany: z.string().min(1, "Company required"),
  videoUrl: z.string().min(1, "Video URL required"),
  thumbnailUrl: z.string().optional(),
  sortOrder: z.coerce.number().default(0)
});

type VideoValues = z.infer<typeof videoSchema>;

export function AdminVideoTestimonials() {
  const { data: videos, isLoading } = useListVideoTestimonials();
  const createVideo = useCreateVideoTestimonial();
  const updateVideo = useUpdateVideoTestimonial();
  const deleteVideo = useDeleteVideoTestimonial();
  const queryClient = useQueryClient();

  const [editingId, setEditingId] = useState<number | "new" | null>(null);

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<VideoValues>({
    resolver: zodResolver(videoSchema),
    defaultValues: { sortOrder: 0 }
  });

  const thumbnailUrl = watch("thumbnailUrl");
  const videoUrl = watch("videoUrl");

  const startEdit = (item: any) => {
    reset({
      clientName: item.clientName,
      clientCompany: item.clientCompany,
      videoUrl: item.videoUrl,
      thumbnailUrl: item.thumbnailUrl || "",
      sortOrder: item.sortOrder
    });
    setEditingId(item.id);
  };

  const startNew = () => {
    reset({ clientName: "", clientCompany: "", videoUrl: "", thumbnailUrl: "", sortOrder: 0 });
    setEditingId("new");
  };

  const onSubmit = async (data: VideoValues) => {
    try {
      if (editingId === "new") {
        await createVideo.mutateAsync({ data });
      } else if (editingId) {
        await updateVideo.mutateAsync({ id: editingId, data });
      }
      queryClient.invalidateQueries({ queryKey: getListVideoTestimonialsQueryKey() });
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert("Error saving video testimonial");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this video?")) {
      await deleteVideo.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListVideoTestimonialsQueryKey() });
    }
  };

  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">Video Testimonials</h1>
            <p className="text-muted-foreground">Manage client review videos.</p>
          </div>
          {editingId === null && (
            <button 
              onClick={startNew}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90"
            >
              <Plus className="w-4 h-4" /> Add Video
            </button>
          )}
        </div>

        {editingId !== null ? (
          <div className="bg-card border border-border rounded-3xl p-8 shadow-lg mb-8">
            <div className="flex justify-between items-center mb-6 border-b border-border pb-4">
              <h2 className="text-xl font-display font-bold">{editingId === "new" ? "New Video" : "Edit Video"}</h2>
              <button onClick={() => setEditingId(null)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Client Name</label>
                  <input {...register("clientName")} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
                  {errors.clientName && <p className="text-xs text-destructive">{errors.clientName.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Company Name</label>
                  <input {...register("clientCompany")} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
                  {errors.clientCompany && <p className="text-xs text-destructive">{errors.clientCompany.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-muted/50 rounded-xl border border-border">
                <div className="space-y-4">
                  <h3 className="font-medium">Video Source</h3>
                  <div className="space-y-2">
                    <label className="text-sm text-muted-foreground">Paste External URL (YouTube/Vimeo)</label>
                    <input {...register("videoUrl")} placeholder="https://" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm" />
                  </div>
                  <div className="text-center text-xs text-muted-foreground font-mono font-bold my-2">OR</div>
                  <UploadField 
                    label="Upload Video File directly" 
                    type="video"
                    accept="video/*"
                    value={videoUrl} 
                    onChange={(url) => setValue("videoUrl", url, { shouldValidate: true })} 
                  />
                  {errors.videoUrl && <p className="text-xs text-destructive">{errors.videoUrl.message}</p>}
                </div>

                <div className="space-y-4 border-t md:border-t-0 md:border-l border-border pt-4 md:pt-0 md:pl-6">
                  <h3 className="font-medium">Thumbnail Image</h3>
                  <p className="text-xs text-muted-foreground mb-4">Shown before the video plays.</p>
                  <UploadField 
                    label="" 
                    value={thumbnailUrl} 
                    onChange={(url) => setValue("thumbnailUrl", url)} 
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-sm font-medium">Sort Order:</label>
                <input type="number" {...register("sortOrder")} className="w-24 px-3 py-2 rounded-lg border border-border bg-background" />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setEditingId(null)} className="px-4 py-2 text-muted-foreground hover:bg-muted rounded-lg font-medium">
                  Cancel
                </button>
                <button type="submit" disabled={createVideo.isPending || updateVideo.isPending} className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Video
                </button>
              </div>
            </form>
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <div className="col-span-full p-8 text-center text-muted-foreground">Loading...</div>
          ) : videos?.length === 0 ? (
            <div className="col-span-full p-12 text-center text-muted-foreground bg-card border border-border rounded-3xl">
              No videos yet.
            </div>
          ) : (
            videos?.sort((a,b) => a.sortOrder - b.sortOrder).map(v => (
              <div key={v.id} className="bg-card border border-border rounded-2xl overflow-hidden group shadow-sm">
                <div className="aspect-video bg-black relative">
                  {v.thumbnailUrl ? (
                    <img src={`${baseUrl}/api${v.thumbnailUrl}`} className="w-full h-full object-cover opacity-80" alt="" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/50 text-xs">No Thumbnail</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex flex-col justify-end">
                    <h3 className="text-white font-bold">{v.clientName}</h3>
                    <p className="text-white/80 text-sm">{v.clientCompany}</p>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between bg-muted/30">
                  <span className="text-xs text-muted-foreground">Order: {v.sortOrder}</span>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(v)} className="p-1.5 text-muted-foreground hover:text-primary transition-colors rounded hover:bg-muted">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(v.id)} className="p-1.5 text-muted-foreground hover:text-destructive transition-colors rounded hover:bg-destructive/10">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
