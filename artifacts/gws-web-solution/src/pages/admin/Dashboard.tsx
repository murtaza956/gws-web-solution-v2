import { AdminLayout } from "@/components/AdminLayout";
import { 
  useListPortfolioProjects, 
  useListBlogPosts, 
  useListContactSubmissions,
  useListNewsUpdates
} from "@workspace/api-client-react";
import { FolderKanban, FileText, MessageSquare, Newspaper, ArrowRight, Settings } from "lucide-react";
import { Link } from "wouter";

export function AdminDashboard() {
  const { data: projects } = useListPortfolioProjects();
  const { data: posts } = useListBlogPosts();
  const { data: contacts } = useListContactSubmissions();
  const { data: news } = useListNewsUpdates();

  const stats = [
    { label: "Portfolio Projects", value: projects?.length || 0, icon: FolderKanban, href: "/admin/portfolio", color: "bg-blue-500" },
    { label: "Published Articles", value: posts?.filter(p => p.published).length || 0, icon: FileText, href: "/admin/blog", color: "bg-purple-500" },
    { label: "Unread Messages", value: contacts?.filter(c => c.status === "unread").length || 0, icon: MessageSquare, href: "/admin/contacts", color: "bg-orange-500" },
    { label: "News Updates", value: news?.length || 0, icon: Newspaper, href: "/admin/news", color: "bg-green-500" },
  ];

  const recentContacts = contacts?.slice(0, 5) || [];

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-display font-bold text-primary mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Here's what's happening with your website today.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="bg-card border border-border p-6 rounded-3xl shadow-sm relative overflow-hidden group">
                <div className={`absolute top-0 right-0 w-24 h-24 ${stat.color} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`} />
                <div className="flex items-start justify-between mb-4 relative z-10">
                  <div className={`p-3 rounded-2xl ${stat.color} text-white`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-display font-bold text-foreground">{stat.value}</span>
                </div>
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                  <Link href={stat.href} className="text-primary hover:text-accent transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <div className="bg-card border border-border rounded-3xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl text-primary">Recent Inquiries</h2>
              <Link href="/admin/contacts" className="text-sm text-accent hover:underline">View All</Link>
            </div>
            
            {recentContacts.length > 0 ? (
              <div className="space-y-4">
                {recentContacts.map(contact => (
                  <div key={contact.id} className="p-4 rounded-2xl border border-border/50 bg-background flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-foreground">{contact.name}</span>
                        {contact.status === "unread" && (
                          <span className="w-2 h-2 rounded-full bg-accent" />
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">{contact.serviceCategory}</div>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">
                      {new Date(contact.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">No recent inquiries.</div>
            )}
          </div>
          
          <div className="bg-card border border-border rounded-3xl shadow-sm p-6 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
            <h2 className="font-display font-bold text-2xl mb-4">Quick Actions</h2>
            <p className="text-primary-foreground/80 mb-8">Need to update the site quickly?</p>
            
            <div className="space-y-3">
              <Link href="/admin/portfolio" className="flex items-center gap-3 p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-colors">
                <FolderKanban className="w-5 h-5" /> 
                <span className="font-medium">Add New Project</span>
              </Link>
              <Link href="/admin/blog" className="flex items-center gap-3 p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-colors">
                <FileText className="w-5 h-5" /> 
                <span className="font-medium">Write Blog Post</span>
              </Link>
              <Link href="/admin/chatbot" className="flex items-center gap-3 p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-colors">
                <Settings className="w-5 h-5" /> 
                <span className="font-medium">Tune AI Chatbot</span>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
