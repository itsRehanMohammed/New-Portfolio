import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Instagram, Dribbble, Heart } from 'lucide-react';
import type { PortfolioData } from '../../types/portfolio';

interface FooterProps {
  data: PortfolioData;
}

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  dribbble: Dribbble,
};

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer({ data }: FooterProps) {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <motion.a
              href="#"
              className="text-2xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              {data.hero.name.split(' ')[0]}
              <span className="text-text-primary">.</span>
            </motion.a>
            <p className="mt-4 text-text-secondary text-sm leading-relaxed">
              {data.hero.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-text-primary font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-text-secondary hover:text-accent-primary transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-text-primary font-semibold mb-4">Connect</h3>
            <div className="flex gap-4">
              {data.social.map((social) => {
                const Icon = iconMap[social.icon.toLowerCase()];
                return (
                  <motion.a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-background rounded-lg text-text-secondary hover:text-accent-primary hover:bg-surface-hover transition-all duration-200"
                    whileHover={{ y: -2, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.platform}
                  >
                    {Icon && <Icon size={20} />}
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">{data.footer.copyright}</p>
          {/* <p className="text-text-muted text-sm flex items-center gap-1">
            Built with <Heart size={14} className="text-red-500 fill-red-500" /> using React & Tailwind CSS
          </p> */}
        </div>
      </div>
    </footer>
  );
}
