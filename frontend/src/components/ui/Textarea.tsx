/**
 * Textarea Component
 * Styled textarea with auto-resize, character counter, and validation states
 */

'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils/cn';

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> {
  label?: string;
  error?: string;
  helperText?: string;
  autoResize?: boolean;
  maxLength?: number;
  showCharCount?: boolean;
  className?: string;
}

/**
 * Custom Textarea Component with glassmorphic design
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      autoResize = false,
      maxLength,
      showCharCount = false,
      className,
      value,
      onChange,
      disabled,
      ...props
    },
    ref
  ) => {
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const [charCount, setCharCount] = useState(0);

    // Auto-resize functionality
    useEffect(() => {
      if (autoResize && textareaRef.current) {
        const textarea = textareaRef.current;
        textarea.style.height = 'auto';
        textarea.style.height = `${textarea.scrollHeight}px`;
      }
    }, [value, autoResize]);

    // Update character count
    useEffect(() => {
      if (value !== undefined) {
        setCharCount(String(value).length);
      }
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      
      // Enforce maxLength if specified
      if (maxLength && newValue.length > maxLength) {
        return;
      }

      setCharCount(newValue.length);
      onChange?.(e);
    };

    // Combine refs
    const setRefs = (element: HTMLTextAreaElement | null) => {
      textareaRef.current = element;
      if (typeof ref === 'function') {
        ref(element);
      } else if (ref) {
        ref.current = element;
      }
    };

    return (
      <div className={cn('w-full', className)}>
        {/* Label */}
        {label && (
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            {label}
          </label>
        )}

        {/* Textarea */}
        <div className="relative">
          <textarea
            ref={setRefs}
            value={value}
            onChange={handleChange}
            disabled={disabled}
            maxLength={maxLength}
            className={cn(
              'w-full px-4 py-3 rounded-xl',
              'bg-white/10 backdrop-blur-md',
              'border border-white/20',
              'text-neutral-700 placeholder:text-neutral-400',
              'transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500',
              'resize-none',
              !disabled && 'hover:bg-white/15 hover:border-white/30',
              disabled && 'opacity-50 cursor-not-allowed bg-neutral-100',
              error && 'border-red-500 focus:ring-red-500/20 focus:border-red-500',
              autoResize ? 'min-h-[100px]' : 'h-32'
            )}
            {...props}
          />

          {/* Character Counter */}
          {(showCharCount || maxLength) && (
            <div className="absolute bottom-2 right-2 text-xs text-neutral-400">
              {charCount}
              {maxLength && ` / ${maxLength}`}
            </div>
          )}
        </div>

        {/* Helper Text or Error */}
        {(error || helperText) && (
          <p
            className={cn(
              'mt-1 text-sm',
              error ? 'text-red-500' : 'text-neutral-500'
            )}
          >
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;

// Made with Bob