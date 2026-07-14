import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useListPortfolioProjects } from "@workspace/api-client-react";

export function PortfolioGrid() {
  const { data: projects, isLoading } = useListPortfolioProjects();
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map(i => (
          <div key={i} className="aspect-video bg-muted animate-pulse rounded-2xl" />
        ))}
      </div>
    );
  }

  if (!projects?.length) return null;

  const featured = [...projects].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {featured.map((project, i) => (
        <motion.a
          key={project.id}
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="group block relative rounded-3xl overflow-hidden aspect-[4/3] bg-card border border-border shadow-md"
        >
          <img 
            src={project.screenshotUrl.startsWith('http') || project.screenshotUrl.startsWith('/portfolio') ? project.screenshotUrl : `${baseUrl}/api${project.screenshotUrl}`} 
            alt={project.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
            <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <span className="text-accent text-sm font-bold uppercase tracking-wider mb-2 block">{project.category}</span>
              <h3 className="text-2xl font-display font-bold text-white flex items-center justify-between">
                {project.name}
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </h3>
              <p className="text-white/80 text-sm mt-2 font-mono">{project.domain}</p>
            </div>
          </div>
        </motion.a>
      ))}
    </div>
  );
}
