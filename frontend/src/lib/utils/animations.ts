/**
 * Animation Utilities
 * Reusable Framer Motion animation variants and helpers
 */

import { Variants } from 'framer-motion';

/**
 * Fade in animation from opacity 0 to 1
 */
export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

/**
 * Fade in with upward motion
 */
export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: { opacity: 0, y: 40 },
};

/**
 * Fade in with downward motion
 */
export const fadeInDown: Variants = {
  initial: { opacity: 0, y: -40 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: { opacity: 0, y: -40 },
};

/**
 * Slide in from left
 */
export const slideInLeft: Variants = {
  initial: { opacity: 0, x: -60 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: { opacity: 0, x: -60 },
};

/**
 * Slide in from right
 */
export const slideInRight: Variants = {
  initial: { opacity: 0, x: 60 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: { opacity: 0, x: 60 },
};

/**
 * Scale in animation
 */
export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: { opacity: 0, scale: 0.8 },
};

/**
 * Floating animation (continuous)
 */
export const float: Variants = {
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

/**
 * Pulse animation (continuous)
 */
export const pulse: Variants = {
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

/**
 * Rotate animation (continuous)
 */
export const rotate: Variants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: 'linear',
    },
  },
};

/**
 * Stagger container for children animations
 */
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

/**
 * Fast stagger container
 */
export const staggerContainerFast: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

/**
 * Slow stagger container
 */
export const staggerContainerSlow: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

/**
 * Create custom fade in with delay
 */
export const createFadeIn = (delay: number = 0): Variants => ({
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: {
      delay,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
});

/**
 * Create custom fade in up with delay
 */
export const createFadeInUp = (delay: number = 0): Variants => ({
  initial: { opacity: 0, y: 40 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      delay,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
});

/**
 * Create custom scale in with delay
 */
export const createScaleIn = (delay: number = 0): Variants => ({
  initial: { opacity: 0, scale: 0.8 },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: {
      delay,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
});

/**
 * Scroll reveal animation (use with viewport prop)
 */
export const scrollReveal: Variants = {
  initial: { opacity: 0, y: 50 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

/**
 * Viewport options for scroll animations
 */
export const scrollViewport = { once: true, amount: 0.3 };

/**
 * Hover scale effect
 */
export const hoverScale = {
  whileHover: { 
    scale: 1.05,
    transition: { duration: 0.2 },
  },
  whileTap: { scale: 0.95 },
};

/**
 * Hover lift effect
 */
export const hoverLift = {
  whileHover: { 
    y: -8,
    transition: { duration: 0.2 },
  },
};

/**
 * Hover glow effect (use with className)
 */
export const hoverGlow = {
  whileHover: { 
    boxShadow: '0 0 30px rgba(16, 185, 129, 0.4)',
    transition: { duration: 0.3 },
  },
};

// Made with Bob