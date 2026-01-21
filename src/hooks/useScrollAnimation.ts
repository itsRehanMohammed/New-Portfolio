import { useRef } from 'react';
import { useInView } from 'framer-motion';
import type { UseInViewOptions } from 'framer-motion';

interface UseScrollAnimationOptions extends UseInViewOptions {
  threshold?: number;
}

export function useScrollAnimation(options: UseScrollAnimationOptions = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px',
    ...options,
  });

  const animationVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return {
    ref,
    isInView,
    animationVariants,
    animate: isInView ? 'visible' : 'hidden',
  };
}

export default useScrollAnimation;
