import React from "react";
import { motion } from "framer-motion";
import { Heart, Github, Linkedin, Mail } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const quickLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  const { toast } = useToast();

  const handleSocialClick = (platform) => {
    const links = {
      github: "https://github.com/Shabanshaikhramajn",
      linkedin: "https://www.linkedin.com/in/shaikhshabanali/",
      email: "mailto:shabanshaikh7234@gmail.com",
    };

    if (links[platform]) {
      window.open(links[platform], "_blank", "noopener,noreferrer");
    } else {
      toast({
        title: "🚧 Link not available",
        description: "This link is not available yet.",
      });
    }
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-muted/50 md:backdrop-blur-sm border-t border-border pt-10 lg:pt-12 pb-6 px-4 sm:px-6 lg:px-8">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="container mx-auto max-w-6xl">
        <div className="grid sm:grid-cols-3 gap-8 sm:gap-6 items-start text-center sm:text-left">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Shaban Shaikh
            </h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto sm:mx-0">
              Flutter Developer crafting fast, reliable cross-platform apps.
            </p>
          </motion.div>

          {/* Quick links */}
          <motion.nav
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center sm:items-center gap-2"
          >
            <p className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-1">
              Quick Links
            </p>
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm text-muted-foreground hover:text-blue-400 transition-colors relative group w-fit"
              >
                {link.label}
                <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-blue-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </motion.nav>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center sm:items-end gap-3"
          >
            <p className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
              Connect
            </p>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleSocialClick("github")}
                aria-label="GitHub"
                title="GitHub"
                className="p-2.5 bg-muted hover:bg-muted/70 border border-border rounded-full transition-all duration-300 hover:shadow-md hover:shadow-blue-500/20 hover:border-blue-500/50"
              >
                <Github className="w-4 h-4 text-muted-foreground hover:text-foreground" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleSocialClick("linkedin")}
                aria-label="LinkedIn"
                title="LinkedIn"
                className="p-2.5 bg-muted hover:bg-muted/70 border border-border rounded-full transition-all duration-300 hover:shadow-md hover:shadow-blue-500/20 hover:border-blue-500/50"
              >
                <Linkedin className="w-4 h-4 text-muted-foreground hover:text-foreground" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleSocialClick("email")}
                aria-label="Email"
                title="Email"
                className="p-2.5 bg-muted hover:bg-muted/70 border border-border rounded-full transition-all duration-300 hover:shadow-md hover:shadow-blue-500/20 hover:border-blue-500/50"
              >
                <Mail className="w-4 h-4 text-muted-foreground hover:text-foreground" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 pt-5 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-current" /> by Shaban Shaikh
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
