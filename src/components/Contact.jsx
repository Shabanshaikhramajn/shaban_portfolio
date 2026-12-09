import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Linkedin,
  Github,
  Copy,
  Check,
  MessageCircle,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const EMAIL = "shabanshaikh7234@gmail.com";

const socialLinks = [
  {
    icon: <Linkedin className="w-5 h-5" />,
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shaikhshabanali/",
  },
  {
    icon: <Github className="w-5 h-5" />,
    name: "GitHub",
    href: "https://github.com/Shabanshaikhramajn",
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast({ title: "📋 Email copied", description: EMAIL });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSocialClick = (url) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      toast({
        title: "🚧 Link Coming Soon",
        description: "This link is not available yet.",
      });
    }
  };

  return (
    <section id="contact" className="py-10 lg:py-14 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-7 lg:mb-9"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-4"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Let's Connect
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-bold mb-3">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full mb-4" />
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
        </motion.div>

        {/* Unified contact card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative overflow-hidden bg-card/80 md:backdrop-blur-sm border border-border rounded-2xl shadow-lg p-5 sm:p-6 lg:p-7"
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-transparent" />

          <div className="flex flex-col sm:flex-row items-stretch gap-5 sm:gap-0">
            {/* Email */}
            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-center gap-3 flex-1 sm:pr-5 py-1"
            >
              <div className="w-11 h-11 shrink-0 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="font-medium text-foreground group-hover:text-blue-400 transition-colors truncate">
                  {EMAIL}
                </p>
              </div>
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileTap={{ scale: 0.9 }}
                title="Copy email"
                aria-label="Copy email address"
                className="ml-auto sm:ml-2 shrink-0 p-2 rounded-lg text-muted-foreground hover:text-blue-400 hover:bg-blue-500/10 transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </motion.button>
            </a>

            <div className="hidden sm:block w-px bg-border mx-1" />
            <div className="block sm:hidden h-px bg-border" />

            {/* Location */}
            <div className="flex items-center gap-3 flex-1 sm:px-5 py-1">
              <div className="w-11 h-11 shrink-0 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-500 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="font-medium text-foreground">Kolhapur, India</p>
              </div>
            </div>

            <div className="hidden sm:block w-px bg-border mx-1" />
            <div className="block sm:hidden h-px bg-border" />

            {/* Socials */}
            <div className="flex items-center justify-center gap-3 sm:pl-5 py-1">
              {socialLinks.map((social) => (
                <motion.button
                  key={social.name}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handleSocialClick(social.href)}
                  title={social.name}
                  aria-label={social.name}
                  className="p-2.5 bg-muted/60 border border-border rounded-full hover:border-blue-500 hover:text-blue-400 transition-all duration-300 shadow-sm hover:shadow-blue-500/20"
                >
                  {social.icon}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
