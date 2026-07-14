import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useListTestimonials } from "@workspace/api-client-react";

export function TestimonialGrid() {
  const { data: testimonials, isLoading } = useListTestimonials();
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  if (isLoading) return null;
  const published = testimonials?.filter(t => t.published).sort((a, b) => a.sortOrder - b.sortOrder) || [];
  
  if (!published.length) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {published.map((t, i) => (
        <motion.div
          key={t.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="bg-card border border-border p-8 rounded-3xl shadow-sm flex flex-col hover-elevate"
        >
          <div className="flex gap-1 mb-6 text-accent">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-5 h-5 ${i < t.rating ? "fill-current" : "opacity-30"}`} />
            ))}
          </div>
          
          <blockquote className="text-foreground/80 leading-relaxed flex-1 mb-8">
            "{t.testimonialText}"
          </blockquote>
          
          <div className="flex items-center gap-4 mt-auto">
            {t.clientLogoUrl ? (
              <div className="w-12 h-12 rounded-full border border-border bg-muted flex items-center justify-center overflow-hidden shrink-0">
                <img src={`${baseUrl}/api${t.clientLogoUrl}`} alt={`${t.clientCompany} logo`} className="w-8 h-8 object-contain" />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-display font-bold text-xl shrink-0">
                {t.clientName.charAt(0)}
              </div>
            )}
            <div>
              <p className="font-bold text-foreground">{t.clientName}</p>
              <p className="text-sm text-muted-foreground">{t.clientCompany}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
