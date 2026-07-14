import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail } from "lucide-react";
import { SiTiktok, SiWhatsapp } from "react-icons/si";

const socials = [
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/gwswebsolution" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com/@gwswebsolution" },
  { icon: SiTiktok, label: "TikTok", href: "https://tiktok.com/@gwswebsolution" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/gwswebsolution" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/company/gwswebsolution" },
  { icon: SiWhatsapp, label: "WhatsApp", href: "https://wa.me/923000000000" },
  { icon: Mail, label: "Email", href: "mailto:info@gwswebsolution.com" },
];

export function SocialTicker() {
  // Duplicate for seamless infinite scroll
  const duplicated = [...socials, ...socials, ...socials, ...socials];

  return (
    <div className="w-full overflow-hidden bg-primary py-4 border-y border-primary-foreground/10 relative">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-primary to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-primary to-transparent z-10" />
      
      <motion.div 
        animate={{ x: ["0%", "-50%"] }}
        transition={{ ease: "linear", duration: 25, repeat: Infinity }}
        className="flex gap-16 md:gap-32 w-max px-8"
      >
        {duplicated.map((social, i) => {
          const Icon = social.icon;
          return (
            <a 
              key={i} 
              href={social.href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-primary-foreground/60 hover:text-accent transition-colors shrink-0 group"
            >
              <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="font-display font-medium tracking-wide">{social.label}</span>
            </a>
          );
        })}
      </motion.div>
    </div>
  );
}
