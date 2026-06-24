/**
 * BestRecommendation Component
 * Highlighted "Best Recommended Action" card with detailed benefits
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  TrendingUp,
  Leaf,
  DollarSign,
  Clock,
  ArrowRight,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { scaleIn, fadeInUp } from '@/lib/utils/animations';
import { AdvisorRecommendation } from '@/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import ImpactMetrics from './ImpactMetrics';

export interface BestRecommendationProps {
  recommendation: AdvisorRecommendation;
  onProceed?: () => void;
  className?: string;
}

/**
 * BestRecommendation Component
 */
export const BestRecommendation: React.FC<BestRecommendationProps> = ({
  recommendation,
  onProceed,
  className,
}) => {
  return (
    <motion.div
      variants={scaleIn}
      initial="initial"
      animate="animate"
      className={cn('relative', className)}
    >
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-green-500 to-primary-500 rounded-3xl blur-xl opacity-30 animate-pulse" />

      {/* Main Card */}
      <div
        className={cn(
          'relative',
          'bg-gradient-to-br from-white via-primary-50/30 to-green-50/30',
          'backdrop-blur-xl',
          'border-2 border-primary-300',
          'rounded-3xl',
          'shadow-glass-lg',
          'overflow-hidden'
        )}
      >
        {/* Header Badge */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-green-500 to-primary-500" />

        <div className="p-8 space-y-6">
          {/* Title Section */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <div>
                  <Badge variant="success" className="mb-1">
                    Best Recommendation
                  </Badge>
                  <h2 className="text-3xl font-bold text-neutral-800">
                    {recommendation.title}
                  </h2>
                </div>
              </div>
              <p className="text-lg text-neutral-600 leading-relaxed">
                {recommendation.description}
              </p>
            </div>

            {/* Sustainability Score */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="flex-shrink-0"
            >
              <div className="relative w-24 h-24">
                <svg className="transform -rotate-90 w-24 h-24">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#E5E5E5"
                    strokeWidth="8"
                    fill="none"
                  />
                  <motion.circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#10B981"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: 251 }}
                    animate={{
                      strokeDashoffset: 251 - (251 * recommendation.sustainabilityScore) / 100,
                    }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{ strokeDasharray: 251 }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {recommendation.sustainabilityScore}
                    </div>
                    <div className="text-xs text-neutral-500">Score</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Key Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div
              variants={fadeInUp}
              className="p-4 rounded-xl bg-green-50 border border-green-200"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-green-600" />
                </div>
                <h4 className="font-semibold text-green-900">Environmental</h4>
              </div>
              <p className="text-sm text-green-700">
                Saves {recommendation.environmentalImpact.co2Reduction}kg CO₂ and diverts{' '}
                {recommendation.environmentalImpact.landfillDiverted}kg from landfills
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              transition={{ delay: 0.1 }}
              className="p-4 rounded-xl bg-amber-50 border border-amber-200"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-amber-600" />
                </div>
                <h4 className="font-semibold text-amber-900">Economic</h4>
              </div>
              <p className="text-sm text-amber-700">
                Estimated value: ${recommendation.economicValue.toFixed(2)}
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
              className="p-4 rounded-xl bg-blue-50 border border-blue-200"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <h4 className="font-semibold text-blue-900">Time Required</h4>
              </div>
              <p className="text-sm text-blue-700">{recommendation.estimatedTime}</p>
            </motion.div>
          </div>

          {/* Pros and Cons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pros */}
            <div>
              <h4 className="text-lg font-semibold text-neutral-800 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Advantages
              </h4>
              <ul className="space-y-2">
                {recommendation.pros.map((pro, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-neutral-700">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cons */}
            <div>
              <h4 className="text-lg font-semibold text-neutral-800 mb-3 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-amber-500" />
                Considerations
              </h4>
              <ul className="space-y-2">
                {recommendation.cons.map((con, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-neutral-700">
                    <XCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Environmental Impact Details */}
          <div className="pt-6 border-t border-neutral-200">
            <ImpactMetrics impact={recommendation.environmentalImpact} showComparison={false} />
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center pt-4"
          >
            <Button
              onClick={onProceed}
              size="lg"
              className="group"
            >
              <span>Proceed with This Action</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default BestRecommendation;

// Made with Bob