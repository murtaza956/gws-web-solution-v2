import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { useListBlogPosts, useListNewsUpdates } from "@workspace/api-client-react";

export function InsightsSection() {
  const { data: posts, isLoading: postsLoading } = useListBlogPosts();
  const { data: news, isLoading: newsLoading } = useListNewsUpdates();
  
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  const recentPosts = posts?.filter(p => p.published).slice(0, 3) || [];
  const recentNews = news?.slice(0, 2) || [];

  if (postsLoading || newsLoading) return null;
  if (!recentPosts.length && !recentNews.length) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      {/* Blog Column */}
      <div className="lg:col-span-2 space-y-8">
        <div className="flex items-end justify-between border-b border-border pb-4">
          <h3 className="font-display text-3xl font-bold text-primary">Latest Intelligence</h3>
          <Link href="/blog" className="text-accent font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            View All <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {recentPosts.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group block"
            >
              <Link href={`/blog/${post.id}`}>
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-muted mb-6">
                  {post.imageUrl ? (
                    <img 
                      src={`${baseUrl}/api${post.imageUrl}`} 
                      alt={post.imageAlt || post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary/5 flex items-center justify-center text-primary/20">
                      No Image
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground mb-3 uppercase tracking-wider">
                  <span className="text-accent font-semibold">{post.category}</span>
                  <span>•</span>
                  <span>{formatDate(post.createdAt)}</span>
                </div>
                <h4 className="text-xl font-display font-bold text-foreground mb-3 group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </h4>
                <p className="text-muted-foreground line-clamp-2">
                  {post.excerpt}
                </p>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>

      {/* News/Updates Column */}
      {recentNews.length > 0 && (
        <div className="space-y-8 bg-card border border-border p-8 rounded-3xl">
          <h3 className="font-display text-2xl font-bold text-primary flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-accent animate-pulse" />
            Company News
          </h3>

          <div className="space-y-8">
            {recentNews.map((item, i) => (
              <motion.article 
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group border-l-2 border-accent/20 pl-6 hover:border-accent transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2">
                  <Calendar className="w-3 h-3" />
                  {formatDate(item.createdAt)}
                </div>
                <h4 className="text-lg font-display font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
                  {item.content}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
