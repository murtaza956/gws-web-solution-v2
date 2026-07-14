import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SeoHead } from "@/components/SeoHead";
import { useListBlogPosts } from "@workspace/api-client-react";
import { formatDate } from "@/lib/utils";
import { services } from "@/lib/services";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { useState, useMemo } from "react";

export function BlogList() {
  const { data: posts, isLoading } = useListBlogPosts();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  const categories = ["All", ...services.map(s => s.title)];

  const filteredPosts = useMemo(() => {
    if (!posts) return [];
    return posts
      .filter(p => p.published)
      .filter(p => activeCategory === "All" || p.category === activeCategory)
      .filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()));
  }, [posts, activeCategory, search]);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-accent selection:text-white">
      <SeoHead 
        title="Insights & Intelligence" 
        description="Read the latest insights on technical scaling, SEO, and digital growth from the experts at GWS Web Solution." 
      />
      <Header />
      
      <main className="flex-1 pt-32 pb-24 md:pt-48 md:pb-32">
        <div className="container mx-auto px-4 md:px-8">
          
          <div className="max-w-3xl mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-display font-bold text-primary mb-6 tracking-tight"
            >
              Insights & <br/><span className="text-accent">Intelligence.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-foreground/70"
            >
              Tactical advice, strategic thinking, and case studies on how to scale a modern business.
            </motion.p>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-6 mb-12 border-b border-border pb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-foreground/70 hover:bg-muted/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input 
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="animate-pulse space-y-4">
                  <div className="aspect-[4/3] bg-muted rounded-2xl" />
                  <div className="h-4 w-1/4 bg-muted rounded" />
                  <div className="h-8 w-3/4 bg-muted rounded" />
                  <div className="h-4 w-full bg-muted rounded" />
                </div>
              ))}
            </div>
          ) : filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16">
              {filteredPosts.map((post, i) => (
                <motion.article 
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group block flex flex-col h-full"
                >
                  <Link href={`/blog/${post.id}`} className="flex-1 flex flex-col">
                    <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-muted mb-6 shadow-sm border border-border">
                      {post.imageUrl ? (
                        <img 
                          src={`${baseUrl}/api${post.imageUrl}`} 
                          alt={post.imageAlt || post.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full bg-primary/5 flex items-center justify-center text-primary/20 font-display text-xl">
                          GWS
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground mb-4 uppercase tracking-wider">
                      <span className="text-accent font-semibold bg-accent/10 px-2 py-1 rounded">{post.category}</span>
                      <span>•</span>
                      <span>{formatDate(post.createdAt)}</span>
                    </div>
                    <h2 className="text-2xl font-display font-bold text-foreground mb-4 group-hover:text-accent transition-colors leading-tight">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground line-clamp-3 mb-6 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="text-primary font-semibold flex items-center gap-2 mt-auto group-hover:gap-3 transition-all">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">No articles found</h3>
              <p className="text-muted-foreground">Try adjusting your category or search term.</p>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
