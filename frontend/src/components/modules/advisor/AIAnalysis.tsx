/**
 * AIAnalysis Component
 * Display all AI recommendations in beautiful glass cards
 */

'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  RefreshCw,
  Wrench,
  Heart,
  Recycle,
  DollarSign,
  Sparkles,
  Leaf,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { fadeInUp, staggerContainer } from '@/lib/utils/animations';
import { AdvisorRecommendation, RecommendationType } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';

export interface AIAnalysisProps {
  recommendations: AdvisorRecommendation[];
  onSelectRecommendation?: (recommendation: AdvisorRecommendation) => void;
  className?: string;
}

// Icon mapping for recommendation types
const typeIcons: Record<RecommendationType, React.ComponentType<{ className?: string }>> = {
  [RecommendationType.REUSE]: RefreshCw,
  [RecommendationType.REPAIR]: Wrench,
  [RecommendationType.DONATE]: Heart,
  [RecommendationType.RECYCLE]: Recycle,
  [RecommendationType.SELL]: DollarSign,
  [RecommendationType.UPCYCLE]: Sparkles,
  [RecommendationType.COMPOST]: Leaf,
};

// Color mapping for recommendation types
const typeColors: Record<RecommendationType, { bg: string; text: string; border: string }> = {
  [RecommendationType.REUSE]: {
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    border: 'border-blue-200',
  },
  [RecommendationType.REPAIR]: {
    bg: 'bg-purple-50',
    text: 'text-purple-600',
    border: 'border-purple-200',
  },
  [RecommendationType.DONATE]: {
    bg: 'bg-pink-50',
    text: 'text-pink-600',
    border: 'border-pink-200',
  },
  [RecommendationType.RECYCLE]: {
    bg: 'bg-green-50',
    text: 'text-green-600',
    border: 'border-green-200',
  },
  [RecommendationType.SELL]: {
    bg: 'bg-amber-50',
    text: 'text-amber-600',
    border: 'border-amber-200',
  },
  [RecommendationType.UPCYCLE]: {
    bg: 'bg-indigo-50',
    text: 'text-indigo-600',
    border: 'border-indigo-200',
  },
  [RecommendationType.COMPOST]: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    border: 'border-emerald-200',
  },
};

/**
 * AIAnalysis Component
 */
export const AIAnalysis: React.FC<AIAnalysisProps> = ({
  recommendations,
  onSelectRecommendation,
  className,
}) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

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
          AI Recommendations
        </h3>
        <p className="text-neutral-600">
          Based on your waste analysis, here are the best options ranked by sustainability
        </p>
      </motion.div>

      {/* Recommendations Grid */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {recommendations.map((recommendation, index) => {
          const Icon = typeIcons[recommendation.type] || RefreshCw;
          const colors = typeColors[recommendation.type] || typeColors[RecommendationType.REUSE];
          const isHovered = hoveredCard === recommendation.id;
          const isBest = index === 0;

          return (
            <motion.div
              key={recommendation.id}
              variants={fadeInUp}
              onHoverStart={() => setHoveredCard(recommendation.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className={cn(
                'relative rounded-2xl overflow-hidden',
                'bg-white/80 backdrop-blur-sm',
                'border-2 transition-all duration-300',
                'hover:shadow-glass-lg hover:scale-105',
                isBest ? 'border-primary-300 shadow-glow' : 'border-white/20'
              )}
            >
              {/* Best Badge */}
              {isBest && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge variant="success">Best Choice</Badge>
                </div>
              )}

              {/* Card Content */}
              <div className="p-6 space-y-4">
                {/* Icon and Title */}
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      'w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0',
                      colors.bg,
                      'border',
                      colors.border
                    )}
                  >
                    <Icon className={cn('w-7 h-7', colors.text)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-bold text-neutral-800 mb-1">
                      {recommendation.title}
                    </h4>
                    <p className="text-sm text-neutral-600 line-clamp-2">
                      {recommendation.description}
                    </p>
                  </div>
                </div>

                {/* Sustainability Score */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-neutral-700">
                      Sustainability Score
                    </span>
                    <span className="text-lg font-bold text-primary-600">
                      {recommendation.sustainabilityScore}
                    </span>
                  </div>
                  <ProgressBar
                    value={recommendation.sustainabilityScore}
                    size="sm"
                    color="success"
                  />
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className={cn('p-3 rounded-lg', colors.bg)}>
                    <div className="flex items-center gap-2 mb-1">
                      <Leaf className={cn('w-4 h-4', colors.text)} />
                      <span className="text-xs font-medium text-neutral-600">CO₂ Saved</span>
                    </div>
                    <p className={cn('text-lg font-bold', colors.text)}>
                      {recommendation.environmentalImpact.co2Reduction}kg
                    </p>
                  </div>
                  <div className={cn('p-3 rounded-lg', colors.bg)}>
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign className={cn('w-4 h-4', colors.text)} />
                      <span className="text-xs font-medium text-neutral-600">Value</span>
                    </div>
                    <p className={cn('text-lg font-bold', colors.text)}>
                      ${recommendation.economicValue}
                    </p>
                  </div>
                </div>

                {/* Time and Difficulty */}
                <div className="flex items-center justify-between text-sm text-neutral-600">
                  <span>⏱️ {recommendation.estimatedTime}</span>
                  <Badge
                    variant={
                      recommendation.difficulty === 'easy'
                        ? 'success'
                        : recommendation.difficulty === 'moderate'
                        ? 'warning'
                        : 'error'
                    }
                  >
                    {recommendation.difficulty}
                  </Badge>
                </div>

                {/* Action Button */}
                <Button
                  onClick={() => onSelectRecommendation?.(recommendation)}
                  variant={isBest ? 'primary' : 'outline'}
                  className="w-full group"
                >
                  <span>View Details</span>
                  <ChevronRight
                    className={cn(
                      'w-4 h-4 ml-2 transition-transform',
                      isHovered && 'translate-x-1'
                    )}
                  />
                </Button>
              </div>

              {/* Hover Glow Effect */}
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-green-500/5 pointer-events-none"
                />
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        className={cn(
          'p-6 rounded-2xl',
          'bg-gradient-to-br from-primary-50 to-green-50',
          'border border-primary-200'
        )}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-primary-600" />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-semibold text-neutral-800 mb-1">
              {recommendations.length} Sustainable Options Available
            </h4>
            <p className="text-sm text-neutral-600">
              Each option has been analyzed for environmental impact, economic value, and ease of
              implementation
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AIAnalysis;

// Made with Bob