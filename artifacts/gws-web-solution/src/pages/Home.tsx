import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SocialTicker } from "@/components/SocialTicker";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { TestimonialGrid } from "@/components/TestimonialGrid";
import { VideoGallery } from "@/components/VideoGallery";
import { ContactForm } from "@/components/ContactForm";
import { InsightsSection } from "@/components/InsightsSection";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Chatbot } from "@/components/Chatbot";
import { SeoHead } from "@/components/SeoHead";
import { services } from "@/lib/services";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useRef } from "react";

export function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div className="min-h-[100dvh] flex flex-col selection:bg-accent selection:text-white">
      <SeoHead 
        title="Technical Growth Partner" 
        description="GWS Web Solution is the technical growth partner ambitious businesses hire once and keep forever. Part in-house dev team, part marketing engine." 
        keywords="web development islamabad, technical partner, SEO services, B2B growth agency"
      />
      <Header />
      
      <main className="flex-1">
        {/* HERO SECTION */}
        <section ref={heroRef} className="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden bg-background">
          <motion.div style={{ y, opacity }} className="absolute inset-0 pointer-events-none">
            <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-accent/5 blur-[120px]" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[100px]" />
          </motion.div>

          <div className="container mx-auto px-4 md:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-8 border border-accent/20"
              >
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Now accepting new partners for 2025
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-primary mb-8 leading-[1.1] tracking-tight"
              >
                We build what you need <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400">
                  to grow.
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg md:text-xl text-foreground/70 mb-12 max-w-2xl mx-auto leading-relaxed"
              >
                GWS Web Solution is the technical growth partner ambitious businesses hire once and keep forever. Part in-house dev team, part marketing engine, always on call.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <a href="#contact" className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95 shadow-xl shadow-primary/20">
                  Partner With Us <ArrowRight className="w-5 h-5" />
                </a>
                <a href="#portfolio" className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent border border-primary/20 text-primary font-semibold text-lg hover:bg-primary/5 transition-colors">
                  View Our Work
                </a>
              </motion.div>
            </div>
            
            {/* STATS */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 max-w-4xl mx-auto border-t border-border pt-12"
            >
              {[
                { end: 120, label: "Projects Delivered", suffix: "+" },
                { end: 80, label: "Happy Clients", suffix: "+" },
                { end: 15, label: "Countries Served", suffix: "+" },
                { end: 6, label: "Years Experience", suffix: "+" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">
                    <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm font-mono uppercase tracking-wider text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <SocialTicker />

        {/* SERVICES SECTION */}
        <section id="services" className="py-24 md:py-32 bg-card relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-3xl mb-16 md:mb-24">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">Our Capabilities</h2>
              <p className="text-xl text-foreground/70">A full-stack approach to growth. We don't just build things; we build systems that generate revenue.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, i) => (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="group relative bg-background border border-border p-8 rounded-3xl hover-elevate transition-all overflow-hidden"
                >
                  <div 
                    className="absolute top-0 right-0 w-32 h-32 opacity-5 rounded-full blur-3xl group-hover:opacity-20 transition-opacity duration-500" 
                    style={{ backgroundColor: service.color }} 
                  />
                  
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                    style={{ backgroundColor: service.color }}
                  >
                    {service.icon}
                  </div>
                  
                  <h3 className="text-xl font-display font-bold text-foreground mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO SECTION */}
        <section id="portfolio" className="py-24 md:py-32 bg-primary">
          <div className="container mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Proof of Concept</h2>
                <p className="text-xl text-primary-foreground/70">We let our work do the talking. Explore how we've solved complex technical challenges and driven measurable growth.</p>
              </div>
            </div>

            <PortfolioGrid />
          </div>
        </section>

        {/* ABOUT / PHILOSOPHY SECTION */}
        <section id="about" className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square bg-muted rounded-full absolute -top-12 -left-12 w-full h-full opacity-50 blur-3xl mix-blend-multiply" />
                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-primary relative z-10 border border-border shadow-2xl p-12 flex flex-col justify-between">
                  <div className="w-16 h-16 bg-accent rounded-full mb-8" />
                  <blockquote className="text-3xl font-display font-bold text-white leading-tight">
                    "Agencies want to sell you a project. <span className="text-accent">We want to build a partnership.</span> The difference is in the code we write and the results we deliver."
                  </blockquote>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">Your In-House Team,<br/>Outsourced.</h2>
                <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
                  <p>
                    We built GWS Web Solution because we saw too many ambitious companies struggling with fragmented agency relationships—one vendor for dev, another for SEO, someone else for ads.
                  </p>
                  <p>
                    We unified the stack. When you partner with us, you get a dedicated squad of engineers, designers, and growth marketers who understand your business model deeply and execute flawlessly.
                  </p>
                </div>

                <ul className="space-y-4 pt-4">
                  {[
                    "No templates, purely custom engineering",
                    "Data-backed marketing that proves ROI",
                    "Direct access to senior talent, no account managers",
                    "Long-term strategic alignment"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium text-foreground">
                      <CheckCircle2 className="text-accent w-6 h-6 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section className="py-24 md:py-32 bg-card border-y border-border">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-3xl mb-16 text-center mx-auto">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Client Success Stories</h2>
              <p className="text-xl text-foreground/70">Don't just take our word for it.</p>
            </div>

            <div className="mb-24">
              <VideoGallery />
            </div>
            
            <TestimonialGrid />
          </div>
        </section>

        {/* INSIGHTS SECTION */}
        <section className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-4 md:px-8">
            <InsightsSection />
          </div>
        </section>

        {/* CONTACT / MAP SECTION */}
        <section id="contact" className="py-24 md:py-32 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
          
          <div className="container mx-auto px-4 md:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Ready to scale?</h2>
                <p className="text-xl text-primary-foreground/70 mb-12">
                  Tell us about your biggest technical challenge or growth objective. We'll show you exactly how we'd solve it.
                </p>

                <div className="rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-square bg-card/10 border border-primary-foreground/20 backdrop-blur-sm p-2">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13274.654877717462!2d73.04543161099684!3d33.7176466031737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf9ceb9fcfc5%3A0x6bba5224e7dc4468!2sF-8%20Markaz%20F%208%20Markaz%20F-8%2C%20Islamabad%2C%20Islamabad%20Capital%20Territory%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1709156094382!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, borderRadius: '1.25rem' }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
}
