import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Twitter, Instagram, Download, GraduationCap, User } from 'lucide-react';
import type { Hero as HeroType, Social } from '../../types/portfolio';
import Button from '../ui/Button';

interface HeroProps {
  data: HeroType;
  social: Social[];
}

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
};

export default function Hero({ data, social }: HeroProps) {
  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    
    <section id="about" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left: Content */}
          <div className="order-2 lg:order-1 space-y-8">
            {/* Greeting & Name */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-accent-primary font-mono text-sm md:text-base mb-2"
              >
                {data.greeting}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary mb-3"
              >
                {data.name}
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-xl sm:text-2xl md:text-3xl font-semibold"
              >
                <span className="bg-gradient-to-r from-accent-primary via-accent-secondary to-gradient-to bg-clip-text text-transparent">
                  {data.title}
                </span>
              </motion.h2>
            </div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-3"
            >
              {data.bio.map((paragraph, index) => (
                <p key={index} className="text-text-secondary leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2 text-text-primary">
                <GraduationCap size={18} className="text-accent-primary" />
                <span className="font-medium text-sm uppercase tracking-wider">Education</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.education.map((edu, index) => (
                  <div
                    key={index}
                    className="p-3 bg-surface/50 rounded-lg border border-border/50"
                  >
                    <p className="text-text-primary font-medium text-sm">{edu.degree}</p>
                    <p className="text-accent-primary text-sm">{edu.field}</p>
                    <p className="text-text-muted text-xs mt-1">{edu.institution} • {edu.year}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button href={data.cta.primary.link} variant="primary" size="md">
                {data.cta.primary.text}
              </Button>
              <Button href={data.resumeLink} variant="secondary" size="md" className="gap-2">
                <Download size={16} />
                Resume
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center gap-3 pt-2"
            >
              {social.slice(0, 4).map((item) => {
                const Icon = iconMap[item.icon.toLowerCase()];
                return (
                  <motion.a
                    key={item.platform}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-surface border border-border text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 transition-all duration-200"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={item.platform}
                  >
                    {Icon && <Icon size={18} />}
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          {/* Right: Image & Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="relative max-w-sm mx-auto lg:max-w-md">
              {/* Profile Image */}
              <div className="relative aspect-square">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-2xl blur-2xl opacity-20 animate-glow" />
                
                {/* Image Container */}
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-border bg-surface">
                  {data.image ? (
                    <img
                      src={data.image}
                      alt={data.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-surface">
                      <User size={100} className="text-text-muted" />
                    </div>
                  )}
                </div>

                {/* Decorative corners */}
                <div className="absolute -bottom-3 -right-3 w-20 h-20 border-2 border-accent-primary/30 rounded-xl -z-10" />
                <div className="absolute -top-3 -left-3 w-20 h-20 border-2 border-accent-secondary/30 rounded-xl -z-10" />
              </div>

              {/* Stats below image */}
              <div className="grid grid-cols-3 gap-3 mt-6">
                {data.stats.slice(0, 3).map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="text-center p-3 bg-surface rounded-xl border border-border"
                  >
                    <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-xs text-text-muted mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={scrollToProjects}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-text-muted hover:text-accent-primary transition-colors"
          aria-label="Scroll down"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={24} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
