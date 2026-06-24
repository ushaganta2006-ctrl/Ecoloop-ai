/**
 * ImpactMetrics Component
 * Display environmental impact metrics with visual representations
 */

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Droplets, Zap, Trash2, TreePine, Car } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { fadeInUp, staggerContainer } from '@/lib/utils/animations';
import { EnvironmentalImpact } from '@/types';
import { ProgressBar } from '@/components/ui/ProgressBar';

export interface ImpactMetricsProps {
  impact: EnvironmentalImpact;
  showComparison?: boolean;
  className?: string;
}

interface MetricConfig {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  unit: string;
  color: string;
  bgColor: string;
  maxValue: number;
  comparison?: string;
}

/**
 * ImpactMetrics Component
 */
export const ImpactMetrics: React.FC<ImpactMetricsProps> = ({
  impact,
  showComparison = true,
  className,
}) => {
  const [animatedValues, setAnimatedValues] = useState({
    co2: 0,
    water: 0,
    energy: 0,
    landfill: 0,
    trees: 0,
  });

  // Animate counter values
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setAnimatedValues({
        co2: Math.round(impact.co2Reduction * progress * 10) / 10,
        water: Math.round(impact.waterSaved * progress),
        energy: Math.round(impact.energySaved * progress),
        landfill: Math.round(impact.landfillDiverted * progress * 10) / 10,
        trees: Math.round(impact.treesEquivalent * progress * 10) / 10,
      });

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [impact]);

  const metrics: MetricConfig[] = [
    {
      icon: Cloud,
      label: 'CO₂ Reduction',
      value: animatedValues.co2,
      unit: 'kg',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      maxValue: 50,
      comparison: `${Math.round(animatedValues.co2 * 2.5)} car miles`,
    },
    {
      icon: Droplets,
      label: 'Water Saved',
      value: animatedValues.water,
      unit: 'liters',
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50',
      maxValue: 500,
      comparison: `${Math.round(animatedValues.water / 8)} bottles`,
    },
    {
      icon: Zap,
      label: 'Energy Saved',
      value: animatedValues.energy,
      unit: 'kWh',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      maxValue: 100,
      comparison: `${Math.round(animatedValues.energy * 24)} hours of LED bulb`,
    },
    {
      icon: Trash2,
      label: 'Landfill Diverted',
      value: animatedValues.landfill,
      unit: 'kg',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      maxValue: 20,
      comparison: `${Math.round(animatedValues.landfill / 0.5)} trash bags`,
    },
    {
      icon: TreePine,
      label: 'Trees Equivalent',
      value: animatedValues.trees,
      unit: 'trees',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      maxValue: 5,
      comparison: `${animatedValues.trees} tree${animatedValues.trees !== 1 ? 's' : ''} planted`,
    },
  ];

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header */}
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        className="text-center"
      >
        <h3 className="text-2xl font-bold text-neutral-800 mb-2">
          Environmental Impact
        </h3>
        <p className="text-neutral-600">
          Your positive contribution to the environment
        </p>
      </motion.div>

      {/* Metrics Grid */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const percentage = Math.min((metric.value / metric.maxValue) * 100, 100);

          return (
            <motion.div
              key={metric.label}
              variants={fadeInUp}
              className={cn(
                'p-6 rounded-2xl',
                'bg-white/80 backdrop-blur-sm',
                'border border-white/20',
                'shadow-glass',
                'hover:shadow-glass-lg',
                'transition-all duration-300'
              )}
            >
              {/* Icon and Label */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={cn(
                    'w-12 h-12 rounded-xl flex items-center justify-center',
                    metric.bgColor
                  )}
                >
                  <Icon className={cn('w-6 h-6', metric.color)} />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-neutral-700">
                    {metric.label}
                  </h4>
                </div>
              </div>

              {/* Value */}
              <div className="mb-3">
                <div className="flex items-baseline gap-2">
                  <span className={cn('text-3xl font-bold', metric.color)}>
                    {metric.value}
                  </span>
                  <span className="text-sm text-neutral-500">{metric.unit}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-3">
                <ProgressBar
                  value={percentage}
                  size="sm"
                  color={
                    metric.color.includes('blue')
                      ? 'primary'
                      : metric.color.includes('green') || metric.color.includes('emerald')
                      ? 'success'
                      : metric.color.includes('amber')
                      ? 'warning'
                      : 'primary'
                  }
                />
              </div>

              {/* Comparison */}
              {showComparison && metric.comparison && (
                <p className="text-xs text-neutral-500">
                  ≈ {metric.comparison}
                </p>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Overall Comparison */}
      {showComparison && (
        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className={cn(
            'p-6 rounded-2xl',
            'bg-gradient-to-br from-primary-50 to-green-50',
            'border border-primary-200',
            'flex items-center gap-4'
          )}
        >
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center flex-shrink-0">
            <Car className="w-8 h-8 text-primary-600" />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-semibold text-neutral-800 mb-1">
              Overall Impact
            </h4>
            <p className="text-sm text-neutral-600">
              {impact.comparisonText}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ImpactMetrics;

// Made with Bob