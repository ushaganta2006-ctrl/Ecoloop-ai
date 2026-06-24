/**
 * ProgressBar Component
 * Animated progress bar with multiple variants
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

export interface ProgressBarProps {
  value: number; // 0-100
  variant?: 'linear' | 'circular';
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'success' | 'warning' | 'error';
  showPercentage?: boolean;
  className?: string;
  label?: string;
}

const colorClasses = {
  primary: 'bg-primary-500',
  success: 'bg-green-500',
  warning: 'bg-amber-500',
  error: 'bg-red-500',
};

const sizeClasses = {
  linear: {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  },
  circular: {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  },
};

/**
 * Linear Progress Bar
 */
const LinearProgress: React.FC<ProgressBarProps> = ({
  value,
  size = 'md',
  color = 'primary',
  showPercentage = false,
  className,
  label,
}) => {
  const clampedValue = Math.min(Math.max(value, 0), 100);

  return (
    <div className={cn('w-full', className)}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm font-medium text-neutral-700">{label}</span>}
          {showPercentage && (
            <span className="text-sm font-semibold text-primary-600">{clampedValue}%</span>
          )}
        </div>
      )}
      <div
        className={cn(
          'w-full bg-neutral-200 rounded-full overflow-hidden',
          sizeClasses.linear[size]
        )}
      >
        <motion.div
          className={cn('h-full rounded-full', colorClasses[color])}
          initial={{ width: 0 }}
          animate={{ width: `${clampedValue}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

/**
 * Circular Progress Bar
 */
const CircularProgress: React.FC<ProgressBarProps> = ({
  value,
  size = 'md',
  color = 'primary',
  showPercentage = true,
  className,
}) => {
  const clampedValue = Math.min(Math.max(value, 0), 100);
  const radius = size === 'sm' ? 20 : size === 'md' ? 28 : 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedValue / 100) * circumference;

  const strokeColorMap = {
    primary: '#10B981',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  };

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg
        className={cn('transform -rotate-90', sizeClasses.circular[size])}
        viewBox="0 0 100 100"
      >
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#E5E5E5"
          strokeWidth="8"
        />
        {/* Progress circle */}
        <motion.circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={strokeColorMap[color]}
          strokeWidth="8"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            strokeDasharray: circumference,
          }}
        />
      </svg>
      {showPercentage && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-neutral-700">{clampedValue}%</span>
        </div>
      )}
    </div>
  );
};

/**
 * Main ProgressBar Component
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({
  variant = 'linear',
  ...props
}) => {
  if (variant === 'circular') {
    return <CircularProgress {...props} />;
  }
  return <LinearProgress {...props} />;
};

export default ProgressBar;

// Made with Bob