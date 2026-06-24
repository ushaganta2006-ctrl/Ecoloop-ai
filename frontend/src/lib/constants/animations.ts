/**
 * Animation Constants
 * Timing functions, durations, and easing curves for consistent animations
 */

export const animations = {
  // Duration in milliseconds
  duration: {
    fast: 150,
    normal: 300,
    slow: 500,
    slower: 700,
  },
  
  // Easing functions
  easing: {
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  },
  
  // Framer Motion variants
  variants: {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    fadeInUp: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 20 },
    },
    fadeInDown: {
      initial: { opacity: 0, y: -20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
    },
    slideInRight: {
      initial: { x: '100%' },
      animate: { x: 0 },
      exit: { x: '100%' },
    },
    slideInLeft: {
      initial: { x: '-100%' },
      animate: { x: 0 },
      exit: { x: '-100%' },
    },
    scaleIn: {
      initial: { scale: 0.9, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { scale: 0.9, opacity: 0 },
    },
    float: {
      animate: {
        y: [0, -20, 0],
        transition: {
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      },
    },
  },
  
  // Transition presets
  transitions: {
    fast: {
      duration: 0.15,
      ease: 'easeOut',
    },
    normal: {
      duration: 0.3,
      ease: 'easeInOut',
    },
    slow: {
      duration: 0.5,
      ease: 'easeInOut',
    },
    spring: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    },
    springBouncy: {
      type: 'spring',
      stiffness: 400,
      damping: 20,
    },
  },
  
  // Stagger children animations
  stagger: {
    fast: {
      staggerChildren: 0.05,
    },
    normal: {
      staggerChildren: 0.1,
    },
    slow: {
      staggerChildren: 0.2,
    },
  },
} as const;

export type AnimationConfig = typeof animations;

/**
 * Get animation variant by name
 */
export function getVariant(name: keyof typeof animations.variants) {
  return animations.variants[name];
}

/**
 * Get transition preset by name
 */
export function getTransition(name: keyof typeof animations.transitions) {
  return animations.transitions[name];
}

/**
 * Create custom stagger animation
 */
export function createStagger(delay: number = 0.1) {
  return {
    animate: {
      transition: {
        staggerChildren: delay,
      },
    },
  };
}

/**
 * Create custom fade animation with delay
 */
export function createFadeIn(delay: number = 0) {
  return {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: {
        delay,
        duration: 0.5,
      },
    },
  };
}

// Made with Bob
