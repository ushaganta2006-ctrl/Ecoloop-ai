/**
 * AIProcessing Component
 * Engaging AI processing animation with status messages
 */

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Sparkles, Zap, Leaf, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface AIProcessingProps {
  className?: string;
}

const processingSteps = [
  { icon: Brain, message: 'Analyzing waste material...', color: 'text-purple-500' },
  { icon: Sparkles, message: 'Identifying best practices...', color: 'text-blue-500' },
  { icon: Leaf, message: 'Calculating environmental impact...', color: 'text-green-500' },
  { icon: TrendingUp, message: 'Evaluating economic value...', color: 'text-amber-500' },
  { icon: Zap, message: 'Generating recommendations...', color: 'text-primary-500' },
];

/**
 * AIProcessing Animation Component
 */
export const AIProcessing: React.FC<AIProcessingProps> = ({ className }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % processingSteps.length);
    }, 600);

    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = processingSteps[currentStep].icon;

  return (
    <div
      className={cn(
        'fixed inset-0 z-50',
        'bg-black/40 backdrop-blur-md',
        'flex items-center justify-center',
        'p-4',
        className
      )}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={cn(
          'relative',
          'w-full max-w-md',
          'bg-white/95 backdrop-blur-xl',
          'rounded-3xl shadow-glass-lg',
          'p-8',
          'overflow-hidden'
        )}
      >
        {/* Background Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-purple-500/10" />

        {/* Animated Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary-400 rounded-full"
              initial={{
                x: Math.random() * 400,
                y: Math.random() * 400,
                opacity: 0,
              }}
              animate={{
                y: [null, -100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10">
          {/* AI Brain Animation */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              {/* Outer Ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-primary-500/30"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ width: 120, height: 120, margin: -10 }}
              />

              {/* Middle Ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-primary-400/40"
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.3,
                }}
                style={{ width: 110, height: 110, margin: -5 }}
              />

              {/* Icon Container */}
              <motion.div
                className={cn(
                  'w-24 h-24 rounded-full',
                  'bg-gradient-to-br from-primary-400 to-primary-600',
                  'flex items-center justify-center',
                  'shadow-glow'
                )}
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CurrentIcon className="w-12 h-12 text-white" />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </div>

          {/* Status Message */}
          <div className="text-center mb-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  'text-lg font-semibold',
                  processingSteps[currentStep].color
                )}
              >
                {processingSteps[currentStep].message}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Progress Bar */}
          <div className="relative h-2 bg-neutral-200 rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </div>

          {/* Processing Steps Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {processingSteps.map((step, index) => (
              <motion.div
                key={index}
                className={cn(
                  'w-2 h-2 rounded-full transition-colors duration-300',
                  index === currentStep
                    ? 'bg-primary-500 scale-125'
                    : 'bg-neutral-300'
                )}
                animate={{
                  scale: index === currentStep ? 1.25 : 1,
                }}
              />
            ))}
          </div>

          {/* AI Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-center"
          >
            <p className="text-sm text-neutral-600">
              Our AI is analyzing your waste to provide the most sustainable recommendations
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default AIProcessing;

// Made with Bob