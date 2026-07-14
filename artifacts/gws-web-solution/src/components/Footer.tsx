import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail } from "lucide-react";
import { SiTiktok, SiWhatsapp } from "react-icons/si";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 mt-auto">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-primary-foreground/10 pb-12">
          
          <div className="col-span-1 md:col-span-2 pr-0 md:pr-12">
            <Link href="/" className="mb-6 inline-flex">
              <Logo variant="light" />
            </Link>
            <p className="text-primary-foreground/70 mb-8 max-w-sm leading-relaxed text-sm">
              The technical growth partner ambitious businesses hire once and keep forever. Part in-house dev team, part marketing engine, always on call.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com/gwswebsolution" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/company/gwswebsolution" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://instagram.com/gwswebsolution" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors">
                <SiWhatsapp className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/#services" className="hover:text-accent transition-colors">Web Development</Link></li>
              <li><Link href="/#services" className="hover:text-accent transition-colors">SEO Optimization</Link></li>
              <li><Link href="/#services" className="hover:text-accent transition-colors">Digital Marketing</Link></li>
              <li><Link href="/#services" className="hover:text-accent transition-colors">AI Automation</Link></li>
              <li><Link href="/#services" className="hover:text-accent transition-colors">Python Solutions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-6">Connect</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li>F-8 Markaz, Islamabad</li>
              <li>Pakistan</li>
              <li className="pt-4 border-t border-primary-foreground/10 mt-4">
                <a href="mailto:info@gwswebsolution.com" className="hover:text-accent transition-colors flex items-center gap-2">
                  <Mail className="w-4 h-4" /> info@gwswebsolution.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} GWS Web Solution. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/admin/login" className="hover:text-primary-foreground transition-colors">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
