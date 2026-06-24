'use client';

import React, { Suspense, lazy } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { FloatingElements } from '@/components/3d/FloatingElements';
import { fadeInUp, fadeInDown, staggerContainer } from '@/lib/utils/animations';

// Lazy load 3D Earth component for better performance
const Earth3D = lazy(() => import('@/components/3d/Earth3D').then(mod => ({ default: mod.Earth3D })));

/**
 * Loading fallback for 3D Earth
 */
function Earth3DFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 animate-pulse" />
    </div>
  );
}

export interface HeroSectionProps {
  className?: string;
}

/**
 * Hero Section Component
 * Impressive hero section with 3D Earth, floating elements, and prominent CTAs
 */
export function HeroSection({ className = '' }: HeroSectionProps) {
  return (
    <section className={cn('relative min-h-screen flex items-center justify-center overflow-hidden', className)}>
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-blue/10" />
      
      {/* Animated mesh gradient overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-500/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-secondary-blue/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-secondary-purple/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      
      {/* Floating ambient elements */}
      <FloatingElements />
      
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Column - Content */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={fadeInDown} className="mb-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 font-medium text-sm border border-primary-200">
                <span className="w-2 h-2 bg-primary-500 rounded-full mr-2 animate-pulse" />
                AI-Powered Circular Economy Platform
              </span>
            </motion.div>
            
            {/* Main Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight"
            >
              Transform Waste Into{' '}
              <span className="gradient-text">Value</span>
              <br />
              Build a{' '}
              <span className="gradient-text">Sustainable Future</span>
            </motion.h1>
            
            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-neutral-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Join the circular economy revolution with AI-powered waste matching, 
              intelligent marketplace solutions, and real-time impact tracking.
            </motion.p>
            
            {/* Key Benefits */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-4 mb-10 justify-center lg:justify-start"
            >
              {['Zero Waste', 'AI Matching', 'Real Impact'].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/50 backdrop-blur-sm border border-neutral-200"
                >
                  <span className="text-primary-500">✓</span>
                  <span className="font-medium text-neutral-700">{benefit}</span>
                </div>
              ))}
            </motion.div>
            
            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto group">
                  <span className="flex items-center gap-2">
                    Analyze Waste
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </span>
                </Button>
              </Link>
              <Link href="/marketplace">
                <Button variant="outline" size="lg" className="w-full sm:w-auto group">
                  <span className="flex items-center gap-2">
                    Explore Marketplace
                    <svg
                      className="w-5 h-5 transform group-hover:scale-110 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </span>
                </Button>
              </Link>
            </motion.div>
            
            {/* Social Proof */}
            <motion.div
              variants={fadeInUp}
              className="mt-12 flex items-center gap-6 justify-center lg:justify-start"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 border-2 border-white"
                  />
                ))}
              </div>
              <div className="text-left">
                <div className="font-semibold text-neutral-800">12,000+ Users</div>
                <div className="text-sm text-neutral-600">Making an impact daily</div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right Column - 3D Earth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative h-[500px] lg:h-[600px]"
          >
            {/* Glow effect behind Earth */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-blue/20 rounded-full blur-3xl" />
            
            {/* 3D Earth Component */}
            <Suspense fallback={<Earth3DFallback />}>
              <Earth3D className="relative z-10" />
            </Suspense>
            
            {/* Floating stats around Earth */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute top-1/4 left-0 glass-card px-4 py-3 rounded-xl"
            >
              <div className="text-2xl font-bold gradient-text">2.5M kg</div>
              <div className="text-xs text-neutral-600">Waste Diverted</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="absolute top-1/2 right-0 glass-card px-4 py-3 rounded-xl"
            >
              <div className="text-2xl font-bold gradient-text">94%</div>
              <div className="text-xs text-neutral-600">Efficiency</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="absolute bottom-1/4 left-1/4 glass-card px-4 py-3 rounded-xl"
            >
              <div className="text-2xl font-bold gradient-text">1.8M kg</div>
              <div className="text-xs text-neutral-600">CO₂ Saved</div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-neutral-400"
        >
          <span className="text-sm font-medium">Scroll to explore</span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}

// Made with Bob