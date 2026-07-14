import { useParams, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SeoHead } from "@/components/SeoHead";
import { useGetBlogPost, useListBlogPosts } from "@workspace/api-client-react";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Share2 } from "lucide-react";
import { motion } from "framer-motion";

export function BlogPost() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);
  
  const { data: post, isLoading, error } = useGetBlogPost(id, { 
    query: { enabled: !!id, queryKey: ["getBlogPost", id] } 
  });
  
  const { data: allPosts } = useListBlogPosts();
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-center px-4">
        <h1 className="text-4xl font-display font-bold text-primary mb-4">Post not found</h1>
        <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist or has been removed.</p>
        <Link href="/blog" className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium">
          Back to Insights
        </Link>
      </div>
    );
  }

  const relatedPosts = allPosts?.filter(p => p.id !== post.id && p.published && p.category === post.category).slice(0, 2);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-accent selection:text-white">
      <SeoHead 
        title={post.seoTitle || post.title} 
        description={post.seoDescription || post.excerpt} 
        keywords={post.seoKeywords}
        image={post.imageUrl ? `${baseUrl}/api${post.imageUrl}` : undefined}
        type="article"
      />
      <Header />
      
      <main className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <article className="container mx-auto px-4 md:px-8 max-w-4xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-12">
            <ArrowLeft className="w-4 h-4" /> Back to all articles
          </Link>

          <header className="mb-12">
            <div className="flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 uppercase tracking-wider">
              <span className="text-accent font-semibold bg-accent/10 px-3 py-1 rounded-full">{post.category}</span>
              <span>•</span>
              <span>{formatDate(post.createdAt)}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary mb-8 leading-tight tracking-tight">
              {post.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-foreground/70 leading-relaxed font-serif">
              {post.excerpt}
            </p>
          </header>

          {post.imageUrl && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="aspect-video w-full rounded-3xl overflow-hidden bg-muted mb-16 shadow-xl border border-border"
            >
              <img 
                src={`${baseUrl}/api${post.imageUrl}`} 
                alt={post.imageAlt || post.title} 
                className="w-full h-full object-cover"
              />
            </motion.div>
          )}

          <div className="prose prose-lg md:prose-xl prose-stone dark:prose-invert max-w-none mb-16 prose-headings:font-display prose-headings:font-bold prose-headings:text-primary prose-a:text-accent prose-img:rounded-2xl">
            {/* Very simple markdown/text renderer - in a real app might use react-markdown */}
            {post.content.split('\n\n').map((paragraph, i) => {
              if (paragraph.startsWith('# ')) return <h1 key={i}>{paragraph.replace('# ', '')}</h1>;
              if (paragraph.startsWith('## ')) return <h2 key={i}>{paragraph.replace('## ', '')}</h2>;
              if (paragraph.startsWith('### ')) return <h3 key={i}>{paragraph.replace('### ', '')}</h3>;
              return <p key={i}>{paragraph}</p>;
            })}
          </div>

          <div className="border-t border-border pt-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-display font-bold text-xl">
                G
              </div>
              <div>
                <div className="font-bold text-foreground">GWS Editorial Team</div>
                <div className="text-sm text-muted-foreground">Technical Growth Experts</div>
              </div>
            </div>
            
            <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors" title="Share article">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </article>

        {relatedPosts && relatedPosts.length > 0 && (
          <div className="container mx-auto px-4 md:px-8 max-w-4xl mt-24 border-t border-border pt-24">
            <h3 className="text-3xl font-display font-bold text-primary mb-12">More on {post.category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map((rp) => (
                <Link key={rp.id} href={`/blog/${rp.id}`} className="group block">
                  <div className="aspect-video rounded-2xl overflow-hidden bg-muted mb-4 border border-border">
                    {rp.imageUrl && (
                      <img 
                        src={`${baseUrl}/api${rp.imageUrl}`} 
                        alt={rp.imageAlt || rp.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                  </div>
                  <h4 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2">
                    {rp.title}
                  </h4>
                  <p className="text-muted-foreground line-clamp-2 text-sm">
                    {rp.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
