import {
  db,
  portfolioProjectsTable,
  blogPostsTable,
  newsUpdatesTable,
  videoTestimonialsTable,
  testimonialsTable,
  chatbotConfigTable,
} from "@workspace/db";

async function main() {
  const existingPortfolio = await db.select().from(portfolioProjectsTable);
  if (existingPortfolio.length === 0) {
    await db.insert(portfolioProjectsTable).values([
      {
        name: "Northline Retailers",
        domain: "northlineretailers.example.com",
        liveUrl: "https://northlineretailers.example.com",
        screenshotUrl: "",
        category: "Web Development",
        description: "A full e-commerce storefront rebuild with a 40% faster checkout flow.",
        featured: true,
        sortOrder: 1,
      },
      {
        name: "Everest Consulting Group",
        domain: "everestconsulting.example.com",
        liveUrl: "https://everestconsulting.example.com",
        screenshotUrl: "",
        category: "Branding",
        description: "Complete brand identity and corporate website for a management consultancy.",
        featured: true,
        sortOrder: 2,
      },
      {
        name: "Bloom Skincare",
        domain: "bloomskincare.example.com",
        liveUrl: "https://bloomskincare.example.com",
        screenshotUrl: "",
        category: "Digital Marketing",
        description: "Launched a nationwide digital marketing campaign that tripled online sales.",
        featured: true,
        sortOrder: 3,
      },
    ]);
    console.log("Seeded portfolio projects");
  }

  const existingBlog = await db.select().from(blogPostsTable);
  if (existingBlog.length === 0) {
    await db.insert(blogPostsTable).values([
      {
        title: "5 Signs Your Business Needs a Website Redesign",
        slug: "5-signs-your-business-needs-a-website-redesign",
        category: "Web Development",
        excerpt: "Is your website still working for you, or against you? Here's how to tell.",
        content:
          "Your website is often the first impression a potential customer has of your business. If it's slow, outdated, or hard to navigate on mobile, you could be losing customers before they even see what you offer. Here are five signs it's time for a redesign, and how GWS Web Solution approaches a rebuild the right way.",
        imageUrl: null,
        imageAlt: "Laptop showing a modern website redesign mockup",
        seoTitle: "5 Signs Your Business Needs a Website Redesign | GWS Web Solution",
        seoDescription:
          "Learn the warning signs that your website is holding your business back and how a redesign can boost conversions.",
        seoKeywords: "website redesign, web development, business website",
        published: true,
      },
      {
        title: "Why SEO Is a Long-Term Investment, Not a Quick Fix",
        slug: "why-seo-is-a-long-term-investment",
        category: "SEO",
        excerpt: "SEO isn't magic, it's momentum. Here's how to build it the right way.",
        content:
          "Many businesses expect overnight results from SEO, but sustainable search rankings are built through consistent, strategic work: technical optimization, quality content, and authoritative backlinks. In this post, we break down what a real SEO roadmap looks like and why patience pays off.",
        imageUrl: null,
        imageAlt: "SEO analytics dashboard showing upward trending traffic",
        seoTitle: "Why SEO Is a Long-Term Investment | GWS Web Solution",
        seoDescription: "Discover why sustainable SEO results take time and how to build a strategy that compounds.",
        seoKeywords: "SEO strategy, search engine optimization, organic traffic",
        published: true,
      },
    ]);
    console.log("Seeded blog posts");
  }

  const existingNews = await db.select().from(newsUpdatesTable);
  if (existingNews.length === 0) {
    await db.insert(newsUpdatesTable).values([
      {
        title: "GWS Web Solution Opens New Islamabad Office",
        content:
          "We're excited to announce the opening of our new headquarters in F-8 Markaz, Islamabad, giving us more room to grow our development and marketing teams.",
        imageUrl: null,
      },
    ]);
    console.log("Seeded news updates");
  }

  const existingVideoTestimonials = await db.select().from(videoTestimonialsTable);
  if (existingVideoTestimonials.length === 0) {
    await db.insert(videoTestimonialsTable).values([
      {
        clientName: "Ahmed Raza",
        clientCompany: "Northline Retailers",
        videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        thumbnailUrl: null,
        sortOrder: 1,
      },
    ]);
    console.log("Seeded video testimonials");
  }

  const existingTestimonials = await db.select().from(testimonialsTable);
  if (existingTestimonials.length === 0) {
    await db.insert(testimonialsTable).values([
      {
        clientName: "Sana Khalid",
        clientCompany: "Everest Consulting Group",
        clientLogoUrl: null,
        rating: 5,
        testimonialText:
          "GWS Web Solution rebuilt our entire online presence and the results have been outstanding. They feel like an extension of our own team.",
        published: true,
        sortOrder: 1,
      },
      {
        clientName: "Bilal Farooq",
        clientCompany: "Bloom Skincare",
        clientLogoUrl: null,
        rating: 5,
        testimonialText:
          "Our digital marketing campaign with GWS tripled our online sales within three months. Responsive, strategic, and reliable.",
        published: true,
        sortOrder: 2,
      },
      {
        clientName: "Hina Aslam",
        clientCompany: "Northline Retailers",
        clientLogoUrl: null,
        rating: 4,
        testimonialText:
          "Professional team that clearly understands both design and business goals. Highly recommend their web development services.",
        published: true,
        sortOrder: 3,
      },
    ]);
    console.log("Seeded testimonials");
  }

  const existingChatbotConfig = await db.select().from(chatbotConfigTable);
  if (existingChatbotConfig.length === 0) {
    await db.insert(chatbotConfigTable).values([
      {
        systemPrompt:
          'You are the friendly, persuasive AI assistant for GWS Web Solution, a digital growth agency in Islamabad, Pakistan, offering Web Development, SEO, Digital Marketing, Social Media Management, Branding, Lead Generation, AI Automation, and Python-Based Solutions. Help visitors understand our services, answer questions warmly and concisely, and encourage them to reach out via the contact form for a free consultation. Never use the word "Global" in relation to our brand name.',
        geminiApiKey: null,
      },
    ]);
    console.log("Seeded chatbot config");
  }

  console.log("Seed complete.");
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
