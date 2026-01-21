import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Clock,  } from 'lucide-react';
import { Section } from '../layout';
import { Button, Input, Textarea } from '../ui';
import type { Contact as ContactType } from '../../types/portfolio';

interface ContactProps {
  data: ContactType;
}

export default function Contact({ data }: ContactProps) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });



  const contactInfo = [
    { icon: Mail, label: 'Email', value: data.email, href: `mailto:${data.email}` },
    { icon: MapPin, label: 'Location', value: data.location },
    { icon: Clock, label: 'Availability', value: data.availability },
  ];

  return (
    <Section
      id="contact"
      title="Get In Touch"
      subtitle="Have a project in mind? Let's work together"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div>
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Let's create something amazing together
            </h3>
            <p className="text-text-secondary">
              I'm always interested in hearing about new projects, creative ideas, 
              or opportunities to be part of your vision. Feel free to reach out!
            </p>
          </div>

          <div className="space-y-4">
            {contactInfo.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-border hover:border-accent-primary/50 transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-accent-primary/10 flex items-center justify-center">
                  <item.icon size={20} className="text-accent-primary" />
                </div>
                <div>
                  <p className="text-text-muted text-sm">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-text-primary hover:text-accent-primary transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-text-primary">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <form
            name="contact"
            method="POST"
            className="space-y-6"
          >
            <input type="hidden" name="form-name" value="contact" />

            <Input
              label="Name"
              name="name"
              type="text"
              placeholder="Your name"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              required
            />
            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="your@email.com"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              required
            />
            <Textarea
              label="Message"
              name="message"
              placeholder="Tell me about your project..."
              rows={5}
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full gap-2"
            >
              {  (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
