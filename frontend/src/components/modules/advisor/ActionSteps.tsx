/**
 * ActionSteps Component
 * Step-by-step action guide with progress tracking
 */

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Circle,
  Clock,
  ChevronDown,
  ChevronUp,
  Lightbulb,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { fadeInUp, staggerContainer } from '@/lib/utils/animations';
import { ActionStep } from '@/types';

export interface ActionStepsProps {
  steps: ActionStep[];
  onStepComplete?: (stepId: string) => void;
  className?: string;
}

/**
 * ActionSteps Component
 */
export const ActionSteps: React.FC<ActionStepsProps> = ({
  steps,
  onStepComplete,
  className,
}) => {
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

  const toggleStep = (stepId: string) => {
    setExpandedSteps((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(stepId)) {
        newSet.delete(stepId);
      } else {
        newSet.add(stepId);
      }
      return newSet;
    });
  };

  const toggleComplete = (stepId: string) => {
    setCompletedSteps((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(stepId)) {
        newSet.delete(stepId);
      } else {
        newSet.add(stepId);
      }
      return newSet;
    });
    onStepComplete?.(stepId);
  };

  const completedCount = completedSteps.size;
  const totalSteps = steps.length;
  const progressPercentage = (completedCount / totalSteps) * 100;

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header with Progress */}
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-neutral-800">Action Steps</h3>
          <div className="text-sm font-medium text-neutral-600">
            {completedCount} of {totalSteps} completed
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative h-3 bg-neutral-200 rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </motion.div>

      {/* Steps List */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-3"
      >
        {steps.map((step, index) => {
          const isExpanded = expandedSteps.has(step.id);
          const isCompleted = completedSteps.has(step.id);
          const isLast = index === steps.length - 1;

          return (
            <motion.div
              key={step.id}
              variants={fadeInUp}
              className={cn(
                'relative rounded-2xl overflow-hidden',
                'bg-white/80 backdrop-blur-sm',
                'border-2 transition-all duration-300',
                isCompleted
                  ? 'border-green-500 bg-green-50/50'
                  : 'border-white/20 hover:border-primary-300'
              )}
            >
              {/* Step Header */}
              <button
                onClick={() => toggleStep(step.id)}
                className="w-full p-6 flex items-start gap-4 text-left"
              >
                {/* Step Number / Checkbox */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleComplete(step.id);
                  }}
                  className={cn(
                    'flex-shrink-0 w-10 h-10 rounded-full',
                    'flex items-center justify-center',
                    'transition-all duration-300',
                    'border-2',
                    isCompleted
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'bg-white border-neutral-300 text-neutral-600 hover:border-primary-500'
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-6 h-6" />
                  ) : (
                    <span className="text-sm font-bold">{step.order}</span>
                  )}
                </button>

                {/* Step Content */}
                <div className="flex-1 min-w-0">
                  <h4
                    className={cn(
                      'text-lg font-semibold mb-1',
                      isCompleted ? 'text-green-700 line-through' : 'text-neutral-800'
                    )}
                  >
                    {step.title}
                  </h4>
                  <p className="text-sm text-neutral-600 mb-2">{step.description}</p>

                  {/* Time Estimate */}
                  {step.estimatedTime && (
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <Clock className="w-4 h-4" />
                      <span>{step.estimatedTime}</span>
                    </div>
                  )}
                </div>

                {/* Expand Icon */}
                <div className="flex-shrink-0">
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-neutral-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-neutral-400" />
                  )}
                </div>
              </button>

              {/* Expanded Content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pl-20 space-y-4">
                      {/* Required Resources */}
                      {step.requiredResources && step.requiredResources.length > 0 && (
                        <div>
                          <h5 className="text-sm font-semibold text-neutral-700 mb-2">
                            Required Resources:
                          </h5>
                          <ul className="space-y-1">
                            {step.requiredResources.map((resource, idx) => (
                              <li
                                key={idx}
                                className="text-sm text-neutral-600 flex items-center gap-2"
                              >
                                <Circle className="w-2 h-2 fill-current" />
                                {resource}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Tips */}
                      {step.tips && step.tips.length > 0 && (
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                          <div className="flex items-start gap-3">
                            <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <h5 className="text-sm font-semibold text-amber-900 mb-2">
                                Tips & Best Practices:
                              </h5>
                              <ul className="space-y-1">
                                {step.tips.map((tip, idx) => (
                                  <li key={idx} className="text-sm text-amber-800">
                                    • {tip}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Connection Line to Next Step */}
              {!isLast && (
                <div className="absolute left-11 bottom-0 w-0.5 h-3 bg-neutral-300 transform translate-y-full" />
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Completion Message */}
      <AnimatePresence>
        {completedCount === totalSteps && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={cn(
              'p-6 rounded-2xl',
              'bg-gradient-to-br from-green-50 to-emerald-50',
              'border-2 border-green-500',
              'text-center'
            )}
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
            <h4 className="text-xl font-bold text-green-800 mb-2">
              All Steps Completed! 🎉
            </h4>
            <p className="text-sm text-green-700">
              Great job! You've completed all the action steps for this recommendation.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ActionSteps;

// Made with Bob