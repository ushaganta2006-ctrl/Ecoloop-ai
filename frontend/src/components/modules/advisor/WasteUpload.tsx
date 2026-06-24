/**
 * WasteUpload Component
 * Drag-and-drop file upload with image preview
 */

'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { fadeIn, scaleIn } from '@/lib/utils/animations';

export interface WasteUploadProps {
  onFilesChange: (files: File[]) => void;
  maxFiles?: number;
  maxSizeMB?: number;
  acceptedTypes?: string[];
  className?: string;
}

/**
 * WasteUpload Component with drag-and-drop functionality
 */
export const WasteUpload: React.FC<WasteUploadProps> = ({
  onFilesChange,
  maxFiles = 5,
  maxSizeMB = 10,
  acceptedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'],
  className,
}) => {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string>('');

  /**
   * Validate file
   */
  const validateFile = (file: File): string | null => {
    // Check file type
    if (!acceptedTypes.includes(file.type)) {
      return `File type ${file.type} is not supported. Please upload images only.`;
    }

    // Check file size
    const sizeMB = file.size / (1024 * 1024);
    if (sizeMB > maxSizeMB) {
      return `File size ${sizeMB.toFixed(1)}MB exceeds maximum ${maxSizeMB}MB.`;
    }

    return null;
  };

  /**
   * Handle file selection
   */
  const handleFiles = useCallback(
    (newFiles: FileList | File[]) => {
      setError('');
      const fileArray = Array.from(newFiles);

      // Check max files limit
      if (files.length + fileArray.length > maxFiles) {
        setError(`Maximum ${maxFiles} files allowed.`);
        return;
      }

      // Validate each file
      const validFiles: File[] = [];
      for (const file of fileArray) {
        const validationError = validateFile(file);
        if (validationError) {
          setError(validationError);
          return;
        }
        validFiles.push(file);
      }

      // Create previews
      const newPreviews: string[] = [];
      validFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newPreviews.push(reader.result as string);
          if (newPreviews.length === validFiles.length) {
            setPreviews([...previews, ...newPreviews]);
          }
        };
        reader.readAsDataURL(file);
      });

      // Update files
      const updatedFiles = [...files, ...validFiles];
      setFiles(updatedFiles);
      onFilesChange(updatedFiles);
    },
    [files, previews, maxFiles, onFilesChange]
  );

  /**
   * Handle drag events
   */
  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const droppedFiles = e.dataTransfer.files;
      if (droppedFiles.length > 0) {
        handleFiles(droppedFiles);
      }
    },
    [handleFiles]
  );

  /**
   * Handle file input change
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  /**
   * Remove file
   */
  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    setFiles(newFiles);
    setPreviews(newPreviews);
    onFilesChange(newFiles);
    setError('');
  };

  return (
    <div className={cn('w-full', className)}>
      {/* Upload Area */}
      <motion.div
        variants={fadeIn}
        initial="initial"
        animate="animate"
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={cn(
          'relative rounded-2xl border-2 border-dashed transition-all duration-300',
          'bg-white/5 backdrop-blur-md',
          isDragging
            ? 'border-primary-500 bg-primary-50/10 shadow-glow'
            : 'border-white/20 hover:border-primary-400 hover:bg-white/10',
          files.length === 0 ? 'p-12' : 'p-6'
        )}
      >
        <input
          type="file"
          id="waste-upload"
          multiple
          accept={acceptedTypes.join(',')}
          onChange={handleInputChange}
          className="hidden"
        />

        {files.length === 0 ? (
          <label
            htmlFor="waste-upload"
            className="flex flex-col items-center justify-center cursor-pointer"
          >
            <motion.div
              animate={{
                y: isDragging ? -10 : 0,
                scale: isDragging ? 1.1 : 1,
              }}
              transition={{ duration: 0.2 }}
              className={cn(
                'w-20 h-20 rounded-full flex items-center justify-center mb-4',
                'bg-gradient-to-br from-primary-400 to-primary-600',
                'shadow-lg',
                isDragging && 'shadow-glow'
              )}
            >
              <Upload className="w-10 h-10 text-white" />
            </motion.div>

            <h3 className="text-xl font-semibold text-neutral-800 mb-2">
              {isDragging ? 'Drop your images here' : 'Upload Waste Images'}
            </h3>
            <p className="text-sm text-neutral-600 mb-4 text-center max-w-md">
              Drag and drop your waste images here, or click to browse
            </p>
            <div className="flex items-center gap-4 text-xs text-neutral-500">
              <span>Max {maxFiles} files</span>
              <span>•</span>
              <span>Up to {maxSizeMB}MB each</span>
              <span>•</span>
              <span>JPG, PNG, WEBP</span>
            </div>
          </label>
        ) : (
          <div className="space-y-4">
            {/* File Previews */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <AnimatePresence>
                {previews.map((preview, index) => (
                  <motion.div
                    key={index}
                    variants={scaleIn}
                    initial="initial"
                    animate="animate"
                    exit={{ scale: 0, opacity: 0 }}
                    className="relative group aspect-square rounded-xl overflow-hidden bg-neutral-100"
                  >
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200" />
                    <button
                      onClick={() => removeFile(index)}
                      className={cn(
                        'absolute top-2 right-2',
                        'w-8 h-8 rounded-full',
                        'bg-red-500 text-white',
                        'flex items-center justify-center',
                        'opacity-0 group-hover:opacity-100',
                        'transition-opacity duration-200',
                        'hover:bg-red-600'
                      )}
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="absolute bottom-2 left-2 right-2">
                      <div className="bg-black/60 backdrop-blur-sm rounded px-2 py-1">
                        <p className="text-xs text-white truncate">
                          {files[index].name}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Add More Button */}
              {files.length < maxFiles && (
                <motion.label
                  htmlFor="waste-upload"
                  variants={scaleIn}
                  initial="initial"
                  animate="animate"
                  className={cn(
                    'aspect-square rounded-xl',
                    'border-2 border-dashed border-neutral-300',
                    'flex flex-col items-center justify-center',
                    'cursor-pointer',
                    'hover:border-primary-500 hover:bg-primary-50/10',
                    'transition-all duration-200'
                  )}
                >
                  <ImageIcon className="w-8 h-8 text-neutral-400 mb-2" />
                  <span className="text-sm text-neutral-600">Add More</span>
                  <span className="text-xs text-neutral-400 mt-1">
                    {files.length}/{maxFiles}
                  </span>
                </motion.label>
              )}
            </div>
          </div>
        )}
      </motion.div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WasteUpload;

// Made with Bob