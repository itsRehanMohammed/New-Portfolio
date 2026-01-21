import { motion } from 'framer-motion';
import { Download, User } from 'lucide-react';
import { Section } from '../layout';
import { Button } from '../ui';
import type { About as AboutType } from '../../types/portfolio';

interface AboutProps {
  data: AboutType;
}

export default function About({ data }: AboutProps) {
  return (
    <Section
      id="about"
      title="About Me"
      subtitle="Get to know me better"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <motion.div
          className="relative"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative w-full max-w-md mx-auto aspect-square">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-2xl blur-2xl opacity-30 animate-glow" />
            
            {/* Image Container */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-border bg-surface">
              {data.image ? (
                <img
                  src={data.image}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-surface">
                  <User size={120} className="text-text-muted" />
                </div>
              )}
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-accent-primary/30 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-accent-secondary/30 rounded-2xl -z-10" />
          </div>
        </motion.div>

        {/* Content */}
        <div className="space-y-6">
          {/* Bio */}
          <div className="space-y-4">
            {data.bio.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-text-secondary leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {data.stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 bg-surface rounded-xl border border-border"
              >
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-text-muted mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Resume Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Button
              href={data.resumeLink}
              variant="primary"
              className="gap-2"
            >
              <Download size={18} />
              Download Resume
            </Button>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
