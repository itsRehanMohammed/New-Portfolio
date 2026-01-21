import { motion } from 'framer-motion';
import { Section } from '../layout';
import type { Skills as SkillsType } from '../../types/portfolio';

interface SkillsProps {
  data: SkillsType;
}

export default function Skills({ data }: SkillsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <Section
      id="skills"
      title="Skills & Technologies"
      subtitle="Technologies I've been working with"
    >
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {data.categories.map((category, categoryIndex) => (
          <motion.div
            key={category.name}
            variants={itemVariants}
            className="bg-surface rounded-xl border border-border p-6 hover:border-accent-primary/50 transition-all duration-300"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
              {category.name}
            </h3>
            <ul className="space-y-3">
              {category.items.map((skill, skillIndex) => (
                <motion.li
                  key={skill}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ 
                    duration: 0.3, 
                    delay: categoryIndex * 0.1 + skillIndex * 0.05 
                  }}
                  viewport={{ once: true }}
                  className="group flex items-center gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-primary/50 group-hover:bg-accent-primary transition-colors" />
                  <span className="text-text-secondary group-hover:text-text-primary transition-colors">
                    {skill}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
