'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { Container } from '@/components/ui/Container';
import { staggerContainer, fadeInUp } from '@/lib/utils/animations';

interface Stat {
  value: string;
  label: string;
  icon: string;
  suffix?: string;
}

/**
 * Animated Counter Component
 */
function AnimatedCounter({ 
  end, 
  duration = 2, 
  suffix = '' 
}: { 
  end: number; 
  duration?: number; 
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const startValue = 0;

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * (end - startValue) + startValue);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, isInView]);

  return (
    <div ref={ref}>
      {count.toLocaleString()}{suffix}
    </div>
  );
}

/**
 * Stat Card Component
 */
function StatCard({ stat, index }: { stat: Stat; index: number }) {
  // Parse numeric value from string (e.g., "2.5M" -> 2.5)
  const parseValue = (value: string): number => {
    const numericPart = parseFloat(value.replace(/[^0-9.]/g, ''));
    return numericPart;
  };

  const numericValue = parseValue(stat.value);
  const suffix = stat.value.replace(/[0-9.]/g, '');

  return (
    <motion.div
      variants={fadeInUp}
      className="relative group"
    >
      <div className="glass-card p-8 rounded-2xl border border-white/20 backdrop-blur-xl bg-white/10 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
        {/* Icon */}
        <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
          {stat.icon}
        </div>
        
        {/* Value */}
        <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
          <AnimatedCounter end={numericValue} suffix={suffix} />
        </div>
        
        {/* Label */}
        <div className="text-neutral-600 font-medium">
          {stat.label}
        </div>
        
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>
    </motion.div>
  );
}

export interface AnimatedStatsProps {
  className?: string;
}

/**
 * Animated Statistics Component
 * Display impressive statistics with animated counters and glassmorphic cards
 */
export function AnimatedStats({ className = '' }: AnimatedStatsProps) {
  const stats: Stat[] = [
    {
      value: '2.5M',
      label: 'Waste Diverted',
      icon: '♻️',
    },
    {
      value: '1.8M',
      label: 'CO₂ Saved',
      icon: '🌍',
    },
    {
      value: '45K',
      label: 'Resources Created',
      icon: '🔄',
    },
    {
      value: '12K',
      label: 'Active Users',
      icon: '👥',
      suffix: '+',
    },
    {
      value: '94',
      label: 'Circular Economy Score',
      icon: '⭐',
      suffix: '%',
    },
  ];

  return (
    <section className={cn('py-20 relative overflow-hidden', className)}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-50 via-white to-neutral-50" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-blue/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      <Container className="relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Our <span className="gradient-text">Impact</span> in Numbers
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Real-time metrics showcasing the positive environmental impact of our community
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

// Made with Bob