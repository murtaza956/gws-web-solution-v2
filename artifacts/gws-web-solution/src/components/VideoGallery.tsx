import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useListVideoTestimonials } from "@workspace/api-client-react";
import { useState } from "react";

export function VideoGallery() {
  const { data: videos, isLoading } = useListVideoTestimonials();
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");
  const [playingId, setPlayingId] = useState<number | null>(null);

  if (isLoading) return null;
  const sorted = videos?.sort((a, b) => a.sortOrder - b.sortOrder) || [];
  
  if (!sorted.length) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {sorted.map((video, i) => (
        <motion.div
          key={video.id}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="relative aspect-video rounded-3xl overflow-hidden bg-black border border-border/50 shadow-xl group"
        >
          {playingId === video.id ? (
            <video 
              src={video.videoUrl.startsWith('http') ? video.videoUrl : `${baseUrl}/api${video.videoUrl}`}
              className="w-full h-full object-cover"
              controls
              autoPlay
            />
          ) : (
            <>
              {video.thumbnailUrl && (
                <img 
                  src={`${baseUrl}/api${video.thumbnailUrl}`} 
                  alt={video.clientName}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                />
              )}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                <button 
                  onClick={() => setPlayingId(video.id)}
                  className="w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:scale-110 transition-transform mb-4 shadow-lg group-hover:animate-pulse"
                >
                  <Play className="w-8 h-8 ml-1" />
                </button>
                <div className="text-center">
                  <h4 className="text-white font-display font-bold text-xl drop-shadow-md">{video.clientName}</h4>
                  <p className="text-white/80 font-medium drop-shadow-md">{video.clientCompany}</p>
                </div>
              </div>
            </>
          )}
        </motion.div>
      ))}
    </div>
  );
}
