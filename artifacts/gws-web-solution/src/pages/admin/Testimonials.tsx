import { AdminLayout } from "@/components/AdminLayout";
import { UploadField } from "@/components/UploadField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  useListTestimonials, 
  useCreateTestimonial, 
  useUpdateTestimonial, 
  useDeleteTestimonial 
} from "@workspace/api-client-react";
import { useState } from "react";
import { Plus, Edit2, Trash2, X, Save, Star } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListTestimonialsQueryKey } from "@workspace/api-client-react";

const testSchema = z.object({
  clientName: z.string().min(1, "Name required"),
  clientCompany: z.string().min(1, "Company required"),
  clientLogoUrl: z.string().optional(),
  rating: z.number().min(1).max(5),
  testimonialText: z.string().min(1, "Text required"),
  published: z.boolean().default(true),
  sortOrder: z.coerce.number().default(0)
});

type TestValues = z.infer<typeof testSchema>;

export function AdminTestimonials() {
  const { data: items, isLoading } = useListTestimonials();
  const createItem = useCreateTestimonial();
  const updateItem = useUpdateTestimonial();
  const deleteItem = useDeleteTestimonial();
  const queryClient = useQueryClient();

  const [editingId, setEditingId] = useState<number | "new" | null>(null);

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<TestValues>({
    resolver: zodResolver(testSchema),
    defaultValues: { rating: 5, published: true, sortOrder: 0 }
  });

  const logoUrl = watch("clientLogoUrl");
  const currentRating = watch("rating");

  const startEdit = (item: any) => {
    reset({
      clientName: item.clientName,
      clientCompany: item.clientCompany,
      clientLogoUrl: item.clientLogoUrl || "",
      rating: item.rating,
      testimonialText: item.testimonialText,
      published: item.published,
      sortOrder: item.sortOrder
    });
    setEditingId(item.id);
  };

  const startNew = () => {
    reset({ clientName: "", clientCompany: "", clientLogoUrl: "", rating: 5, testimonialText: "", published: true, sortOrder: 0 });
    setEditingId("new");
  };

  const onSubmit = async (data: TestValues) => {
    try {
      if (editingId === "new") {
        await createItem.mutateAsync({ data });
      } else if (editingId) {
        await updateItem.mutateAsync({ id: editingId, data });
      }
      queryClient.invalidateQueries({ queryKey: getListTestimonialsQueryKey() });
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert("Error saving review");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this review?")) {
      await deleteItem.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListTestimonialsQueryKey() });
    }
  };

  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">Written Reviews</h1>
            <p className="text-muted-foreground">Manage client testimonials.</p>
          </div>
          {editingId === null && (
            <button 
              onClick={startNew}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90"
            >
              <Plus className="w-4 h-4" /> Add Review
            </button>
          )}
        </div>

        {editingId !== null ? (
          <div className="bg-card border border-border rounded-3xl p-8 shadow-lg mb-8">
            <div className="flex justify-between items-center mb-6 border-b border-border pb-4">
              <h2 className="text-xl font-display font-bold">{editingId === "new" ? "New Review" : "Edit Review"}</h2>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <UploadField 
                  label="Client/Company Logo (Optional)" 
                  value={logoUrl} 
                  onChange={(url) => setValue("clientLogoUrl", url)} 
                />
                
                <div className="space-y-4">
                  <label className="text-sm font-medium">Star Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button 
                        key={star}
                        type="button"
                        onClick={() => setValue("rating", star)}
                        className={`p-2 rounded-full transition-colors ${currentRating >= star ? "text-accent" : "text-muted-foreground bg-muted"}`}
                      >
                        <Star className={`w-6 h-6 ${currentRating >= star ? "fill-current" : ""}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Review Text</label>
                <textarea {...register("testimonialText")} rows={4} className="w-full px-3 py-2 rounded-lg border border-border bg-background" />
                {errors.testimonialText && <p className="text-xs text-destructive">{errors.testimonialText.message}</p>}
              </div>

              <div className="flex items-center gap-6 p-4 bg-muted rounded-xl">
                <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input type="checkbox" {...register("published")} className="w-4 h-4 rounded border-border text-primary" />
                  Published (Visible on site)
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
                <button type="submit" disabled={createItem.isPending || updateItem.isPending} className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Review
                </button>
              </div>
            </form>
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {isLoading ? (
            <div className="col-span-full p-8 text-center text-muted-foreground">Loading...</div>
          ) : items?.length === 0 ? (
            <div className="col-span-full p-12 text-center text-muted-foreground bg-card border border-border rounded-3xl">
              No reviews yet.
            </div>
          ) : (
            items?.sort((a,b) => a.sortOrder - b.sortOrder).map(item => (
              <div key={item.id} className={`bg-card border ${item.published ? 'border-border' : 'border-dashed border-muted-foreground/30 opacity-70'} rounded-2xl p-6 relative group`}>
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => startEdit(item)} className="p-1.5 bg-background border border-border text-muted-foreground hover:text-primary rounded shadow-sm">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-1.5 bg-background border border-border text-muted-foreground hover:text-destructive rounded shadow-sm">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex gap-1 mb-4 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < item.rating ? "fill-current" : "opacity-30"}`} />
                  ))}
                </div>
                
                <p className="text-foreground/80 text-sm mb-6 line-clamp-4">"{item.testimonialText}"</p>
                
                <div className="flex items-center gap-3">
                  {item.clientLogoUrl ? (
                    <img src={`${baseUrl}/api${item.clientLogoUrl}`} alt="" className="w-10 h-10 object-contain rounded bg-white p-1 border border-border" />
                  ) : (
                    <div className="w-10 h-10 bg-primary/10 text-primary rounded flex items-center justify-center font-bold">
                      {item.clientName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <div className="font-bold text-sm">{item.clientName}</div>
                    <div className="text-xs text-muted-foreground">{item.clientCompany}</div>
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
