'use client';

import React from 'react';
import { cn } from '@/lib/utils/cn';

export interface FloatingElementsProps {
  className?: string;
}

/**
 * Floating Elements Component
 * CSS-based floating ambient elements (leaves, recycle symbols, eco icons)
 */
export function FloatingElements({ className = '' }: FloatingElementsProps) {
  // Generate random positions and delays for elements
  const elements = [
    { icon: '🍃', delay: 0, duration: 20, left: '10%', size: 'text-4xl' },
    { icon: '♻️', delay: 2, duration: 25, left: '20%', size: 'text-5xl' },
    { icon: '🍃', delay: 4, duration: 22, left: '30%', size: 'text-3xl' },
    { icon: '🌱', delay: 1, duration: 24, left: '40%', size: 'text-4xl' },
    { icon: '♻️', delay: 3, duration: 23, left: '50%', size: 'text-6xl' },
    { icon: '🍃', delay: 5, duration: 21, left: '60%', size: 'text-3xl' },
    { icon: '🌿', delay: 2, duration: 26, left: '70%', size: 'text-5xl' },
    { icon: '♻️', delay: 4, duration: 24, left: '80%', size: 'text-4xl' },
    { icon: '🍃', delay: 1, duration: 22, left: '90%', size: 'text-3xl' },
    { icon: '🌱', delay: 3, duration: 25, left: '15%', size: 'text-5xl' },
    { icon: '♻️', delay: 5, duration: 23, left: '25%', size: 'text-4xl' },
    { icon: '🍃', delay: 0, duration: 21, left: '35%', size: 'text-3xl' },
    { icon: '🌿', delay: 2, duration: 24, left: '45%', size: 'text-6xl' },
    { icon: '♻️', delay: 4, duration: 22, left: '55%', size: 'text-5xl' },
    { icon: '🍃', delay: 1, duration: 26, left: '65%', size: 'text-3xl' },
    { icon: '🌱', delay: 3, duration: 23, left: '75%', size: 'text-4xl' },
    { icon: '♻️', delay: 5, duration: 25, left: '85%', size: 'text-5xl' },
    { icon: '🍃', delay: 0, duration: 24, left: '95%', size: 'text-3xl' },
  ];

  return (
    <div className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}>
      {elements.map((element, index) => (
        <div
          key={index}
          className={cn(
            'absolute opacity-20 animate-float-slow',
            element.size
          )}
          style={{
            left: element.left,
            top: '-10%',
            animationDelay: `${element.delay}s`,
            animationDuration: `${element.duration}s`,
          }}
        >
          {element.icon}
        </div>
      ))}
      
      <style jsx>{`
        @keyframes float-slow {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.2;
          }
          90% {
            opacity: 0.2;
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
            opacity: 0;
          }
        }
        
        .animate-float-slow {
          animation: float-slow linear infinite;
        }
      `}</style>
    </div>
  );
}

// Made with Bob