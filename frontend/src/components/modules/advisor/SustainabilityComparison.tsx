/**
 * SustainabilityComparison Component
 * Interactive side-by-side comparison of all recommendations
 */

'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Leaf, DollarSign, Clock, Zap } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { fadeInUp, staggerContainer } from '@/lib/utils/animations';
import { AdvisorRecommendation } from '@/types';
import { ProgressBar } from '@/components/ui/ProgressBar';

export interface SustainabilityComparisonProps {
  recommendations: AdvisorRecommendation[];
  className?: string;
}

type ComparisonMetric = 'sustainability' | 'environmental' | 'economic' | 'time';

interface MetricConfig {
  id: ComparisonMetric;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  getValue: (rec: AdvisorRecommendation) => number;
  format: (value: number) => string;
  maxValue: number;
}

/**
 * SustainabilityComparison Component
 */
export const SustainabilityComparison: React.FC<SustainabilityComparisonProps> = ({
  recommendations,
  className,
}) => {
  const [selectedMetric, setSelectedMetric] = useState<ComparisonMetric>('sustainability');

  const metrics: MetricConfig[] = [
    {
      id: 'sustainability',
      label: 'Sustainability Score',
      icon: Leaf,
      getValue: (rec) => rec.sustainabilityScore,
      format: (val) => `${val}`,
      maxValue: 100,
    },
    {
      id: 'environmental',
      label: 'Environmental Impact',
      icon: Zap,
      getValue: (rec) => rec.environmentalImpact.co2Reduction,
      format: (val) => `${val}kg CO₂`,
      maxValue: Math.max(...recommendations.map((r) => r.environmentalImpact.co2Reduction)),
    },
    {
      id: 'economic',
      label: 'Economic Value',
      icon: DollarSign,
      getValue: (rec) => rec.economicValue,
      format: (val) => `$${val.toFixed(2)}`,
      maxValue: Math.max(...recommendations.map((r) => r.economicValue)),
    },
    {
      id: 'time',
      label: 'Time Required',
      icon: Clock,
      getValue: (rec) => {
        // Convert time to minutes for comparison
        const time = rec.estimatedTime.toLowerCase();
        if (time.includes('hour')) {
          const hours = parseFloat(time);
          return hours * 60;
        }
        return parseFloat(time) || 30;
      },
      format: (val) => `${Math.round(val)}min`,
      maxValue: 300, // 5 hours max
    },
  ];

  const currentMetric = metrics.find((m) => m.id === selectedMetric) || metrics[0];

  // Sort recommendations by selected metric
  const sortedRecommendations = [...recommendations].sort(
    (a, b) => currentMetric.getValue(b) - currentMetric.getValue(a)
  );

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header */}
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        className="text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-3">
          <BarChart3 className="w-8 h-8 text-primary-600" />
          <h3 className="text-2xl font-bold text-neutral-800">Compare Options</h3>
        </div>
        <p className="text-neutral-600">
          See how each recommendation stacks up across different metrics
        </p>
      </motion.div>

      {/* Metric Selector */}
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        className="flex flex-wrap gap-3 justify-center"
      >
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const isSelected = selectedMetric === metric.id;

          return (
            <button
              key={metric.id}
              onClick={() => setSelectedMetric(metric.id)}
              className={cn(
                'px-6 py-3 rounded-xl',
                'flex items-center gap-3',
                'border-2 transition-all duration-300',
                'hover:scale-105',
                isSelected
                  ? 'bg-primary-50 border-primary-500 text-primary-700 shadow-lg'
                  : 'bg-white/50 border-neutral-200 text-neutral-600 hover:border-primary-300'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{metric.label}</span>
            </button>
          );
        })}
      </motion.div>

      {/* Comparison Chart */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-4"
      >
        {sortedRecommendations.map((recommendation, index) => {
          const value = currentMetric.getValue(recommendation);
          const percentage = (value / currentMetric.maxValue) * 100;
          const isTop = index === 0;

          return (
            <motion.div
              key={recommendation.id}
              variants={fadeInUp}
              className={cn(
                'p-6 rounded-2xl',
                'bg-white/80 backdrop-blur-sm',
                'border-2 transition-all duration-300',
                isTop ? 'border-primary-300 shadow-glow' : 'border-white/20'
              )}
            >
              <div className="flex items-center gap-4 mb-4">
                {/* Rank Badge */}
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0',
                    'font-bold text-lg',
                    isTop
                      ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg'
                      : 'bg-neutral-100 text-neutral-600'
                  )}
                >
                  {index + 1}
                </div>

                {/* Title */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-lg font-bold text-neutral-800 mb-1">
                    {recommendation.title}
                  </h4>
                  <p className="text-sm text-neutral-600">
                    {currentMetric.format(value)}
                  </p>
                </div>

                {/* Score */}
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary-600">
                    {currentMetric.format(value)}
                  </div>
                  <div className="text-xs text-neutral-500">
                    {Math.round(percentage)}%
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <ProgressBar
                value={percentage}
                size="md"
                color={isTop ? 'success' : 'primary'}
              />

              {/* Additional Info */}
              <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-neutral-500">Sustainability:</span>
                  <span className="ml-2 font-semibold text-neutral-700">
                    {recommendation.sustainabilityScore}
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500">CO₂ Saved:</span>
                  <span className="ml-2 font-semibold text-neutral-700">
                    {recommendation.environmentalImpact.co2Reduction}kg
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500">Value:</span>
                  <span className="ml-2 font-semibold text-neutral-700">
                    ${recommendation.economicValue}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Summary */}
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        className={cn(
          'p-6 rounded-2xl',
          'bg-gradient-to-br from-blue-50 to-cyan-50',
          'border border-blue-200'
        )}
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
            <BarChart3 className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-semibold text-neutral-800 mb-2">
              Comparison Insights
            </h4>
            <p className="text-sm text-neutral-600 leading-relaxed">
              The top recommendation balances {currentMetric.label.toLowerCase()} with other
              important factors. Consider your priorities when choosing the best option for your
              situation.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SustainabilityComparison;

// Made with Bob