import { Route, Switch, Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { HelmetProvider } from 'react-helmet-async';
import NotFound from '@/pages/not-found';

import { Home } from '@/pages/Home';
import { BlogList } from '@/pages/BlogList';
import { BlogPost } from '@/pages/BlogPost';

import { AdminLogin } from '@/pages/admin/Login';
import { AdminDashboard } from '@/pages/admin/Dashboard';
import { AdminPortfolio } from '@/pages/admin/PortfolioProjects';
import { AdminBlogPosts } from '@/pages/admin/BlogPosts';
import { AdminNewsUpdates } from '@/pages/admin/NewsUpdates';
import { AdminVideoTestimonials } from '@/pages/admin/VideoTestimonials';
import { AdminTestimonials } from '@/pages/admin/Testimonials';
import { AdminContactSubmissions } from '@/pages/admin/ContactSubmissions';
import { AdminChatbotConfig } from '@/pages/admin/ChatbotConfig';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/blog" component={BlogList} />
      <Route path="/blog/:id" component={BlogPost} />
      
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/portfolio" component={AdminPortfolio} />
      <Route path="/admin/blog" component={AdminBlogPosts} />
      <Route path="/admin/news" component={AdminNewsUpdates} />
      <Route path="/admin/videos" component={AdminVideoTestimonials} />
      <Route path="/admin/reviews" component={AdminTestimonials} />
      <Route path="/admin/contacts" component={AdminContactSubmissions} />
      <Route path="/admin/chatbot" component={AdminChatbotConfig} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
