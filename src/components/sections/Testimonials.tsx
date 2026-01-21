import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, User } from 'lucide-react';
import { Section } from '../layout';
import type { Testimonial } from '../../types/portfolio';

interface TestimonialsProps {
  data: Testimonial[];
}

export default function Testimonials({ data }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % data.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [data.length]);

  const navigate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      if (newDirection === 1) {
        return (prev + 1) % data.length;
      }
      return prev === 0 ? data.length - 1 : prev - 1;
    });
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  if (data.length === 0) return null;

  return (
    <Section
      id="testimonials"
      title="Testimonials"
      subtitle="What people say about working with me"
    >
      <div className="relative max-w-4xl mx-auto">
        {/* Navigation Buttons */}
        <button
          onClick={() => navigate(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 p-2 rounded-full bg-surface border border-border text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 transition-all"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => navigate(1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 p-2 rounded-full bg-surface border border-border text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 transition-all"
          aria-label="Next testimonial"
        >
          <ChevronRight size={24} />
        </button>

        {/* Testimonial Card */}
        <div className="overflow-hidden px-4">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="bg-surface rounded-2xl border border-border p-8 md:p-12"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote size={40} className="text-accent-primary/30" />
              </div>

              {/* Quote Text */}
              <p className="text-lg md:text-xl text-text-primary leading-relaxed mb-8">
                "{data[currentIndex].quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-surface-hover border-2 border-accent-primary/30">
                  {data[currentIndex].avatar ? (
                    <img
                      src={data[currentIndex].avatar}
                      alt={data[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User size={24} className="text-text-muted" />
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary">
                    {data[currentIndex].name}
                  </h4>
                  <p className="text-text-secondary text-sm">
                    {data[currentIndex].role}, {data[currentIndex].company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {data.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-accent-primary'
                  : 'bg-border hover:bg-text-muted'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
