'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { staggerContainer, fadeInUp, hoverLift } from '@/lib/utils/animations';

interface Feature {
  title: string;
  description: string;
  icon: string;
  color: string;
  badge?: string;
}

/**
 * Feature Card Component
 */
function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover="whileHover"
      className="relative group h-full"
    >
      <motion.div
        variants={hoverLift}
        className="glass-card h-full p-8 rounded-2xl border border-white/20 backdrop-blur-xl bg-white/10 hover:bg-white/15 transition-all duration-300 hover:shadow-2xl"
      >
        {/* Badge */}
        {feature.badge && (
          <div className="mb-4">
            <Badge variant="success" size="sm">
              {feature.badge}
            </Badge>
          </div>
        )}
        
        {/* Icon with colored background */}
        <div 
          className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300"
          style={{ 
            backgroundColor: `${feature.color}20`,
            boxShadow: `0 0 20px ${feature.color}40`
          }}
        >
          <span className="text-4xl">{feature.icon}</span>
        </div>
        
        {/* Title */}
        <h3 className="text-2xl font-bold mb-4 text-neutral-800 group-hover:text-primary-600 transition-colors duration-300">
          {feature.title}
        </h3>
        
        {/* Description */}
        <p className="text-neutral-600 leading-relaxed">
          {feature.description}
        </p>
        
        {/* Hover glow effect */}
        <div 
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle at center, ${feature.color}15, transparent 70%)`
          }}
        />
        
        {/* 3D Transform effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </motion.div>
    </motion.div>
  );
}

export interface FeaturesSectionProps {
  className?: string;
}

/**
 * Features Section Component
 * Beautiful showcase of platform features with glassmorphic cards
 */
export function FeaturesSection({ className = '' }: FeaturesSectionProps) {
  const features: Feature[] = [
    {
      title: 'AI Sustainability Advisor',
      description: 'Get personalized recommendations powered by advanced AI to optimize your waste management and maximize resource recovery.',
      icon: '🤖',
      color: '#10B981',
      badge: 'AI-Powered',
    },
    {
      title: 'Smart Marketplace Matching',
      description: 'Intelligent algorithms automatically connect waste generators with resource seekers, creating perfect circular economy matches.',
      icon: '🎯',
      color: '#3B82F6',
      badge: 'Smart Match',
    },
    {
      title: 'Logistics Management',
      description: 'Streamlined pickup, delivery, and tracking systems ensure smooth operations from waste collection to resource delivery.',
      icon: '🚚',
      color: '#8B5CF6',
    },
    {
      title: 'Impact Tracking',
      description: 'Real-time analytics and visualizations show your environmental impact, CO₂ savings, and contribution to sustainability goals.',
      icon: '📊',
      color: '#F59E0B',
    },
    {
      title: 'Resource Transformation',
      description: 'Advanced processing insights help transform waste materials into valuable resources, closing the loop in the circular economy.',
      icon: '🔄',
      color: '#10B981',
    },
    {
      title: 'Community Rewards',
      description: 'Earn points, badges, and recognition for your sustainability efforts. Join a thriving community of eco-champions.',
      icon: '🏆',
      color: '#EF4444',
      badge: 'New',
    },
  ];

  return (
    <section className={cn('py-24 relative overflow-hidden', className)}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-neutral-50 to-white" />
      
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-blue/30 rounded-full blur-3xl" />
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
          <Badge variant="success" size="lg" className="mb-6">
            Platform Features
          </Badge>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Everything You Need for{' '}
            <span className="gradient-text">Circular Economy</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Comprehensive tools and features designed to make waste-to-resource transformation 
            seamless, efficient, and impactful.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-neutral-600 mb-6">
            Ready to experience the future of waste management?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Explore All Features →
          </motion.button>
        </motion.div>
      </Container>
    </section>
  );
}

// Made with Bob