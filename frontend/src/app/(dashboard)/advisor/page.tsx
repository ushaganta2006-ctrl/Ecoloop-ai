/**
 * AI Sustainability Advisor Page
 * Main page for waste analysis and recommendations
 */

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowLeft, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { fadeIn } from '@/lib/utils/animations';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import WasteUpload from '@/components/modules/advisor/WasteUpload';
import WasteDetailsForm, {
  WasteDetailsFormData,
} from '@/components/modules/advisor/WasteDetailsForm';
import AIProcessing from '@/components/modules/advisor/AIProcessing';
import BestRecommendation from '@/components/modules/advisor/BestRecommendation';
import AIAnalysis from '@/components/modules/advisor/AIAnalysis';
import SustainabilityComparison from '@/components/modules/advisor/SustainabilityComparison';
import ActionSteps from '@/components/modules/advisor/ActionSteps';
import { analyzeWaste } from '@/lib/api/advisor';
import {
  WasteAnalysisResponse,
  AdvisorRecommendation,
  WasteCategory,
  WasteCondition,
  QuantityUnit,
} from '@/types';

type ViewMode = 'input' | 'results' | 'details';

/**
 * AI Advisor Page Component
 */
export default function AdvisorPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('input');
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [formData, setFormData] = useState<WasteDetailsFormData>({
    materialType: WasteCategory.PLASTIC,
    quantity: 1,
    unit: QuantityUnit.KG,
    condition: WasteCondition.GOOD,
    pickupAvailable: false,
    description: '',
  });
  const [analysisResult, setAnalysisResult] = useState<WasteAnalysisResponse | null>(null);
  const [selectedRecommendation, setSelectedRecommendation] =
    useState<AdvisorRecommendation | null>(null);
  const [showComparison, setShowComparison] = useState(false);

  /**
   * Handle form submission and AI analysis
   */
  const handleAnalyze = async () => {
    if (uploadedFiles.length === 0) {
      alert('Please upload at least one image');
      return;
    }

    setIsProcessing(true);

    try {
      // Call AI analysis service
      const result = await analyzeWaste({
        images: uploadedFiles,
        materialType: formData.materialType,
        quantity: formData.quantity,
        unit: formData.unit,
        condition: formData.condition,
        pickupAvailable: formData.pickupAvailable,
        description: formData.description,
      });

      setAnalysisResult(result);
      setViewMode('results');
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Failed to analyze waste. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  /**
   * Handle recommendation selection
   */
  const handleSelectRecommendation = (recommendation: AdvisorRecommendation) => {
    setSelectedRecommendation(recommendation);
    setViewMode('details');
  };

  /**
   * Reset to start over
   */
  const handleStartOver = () => {
    setViewMode('input');
    setUploadedFiles([]);
    setAnalysisResult(null);
    setSelectedRecommendation(null);
    setShowComparison(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-green-50">
      <Container className="py-12">
        {/* Header */}
        <motion.div
          variants={fadeIn}
          initial="initial"
          animate="animate"
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-glow">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-4">
            AI Sustainability Advisor
          </h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Upload images of your waste and get AI-powered recommendations for the most
            sustainable way to manage it
          </p>
        </motion.div>

        {/* Main Content */}
        <AnimatePresence mode="wait">
          {/* Input View */}
          {viewMode === 'input' && (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              {/* Upload Section */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-glass-lg p-8">
                <h2 className="text-2xl font-bold text-neutral-800 mb-6">
                  Step 1: Upload Waste Images
                </h2>
                <WasteUpload onFilesChange={setUploadedFiles} />
              </div>

              {/* Details Form */}
              {uploadedFiles.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-glass-lg p-8"
                >
                  <h2 className="text-2xl font-bold text-neutral-800 mb-6">
                    Step 2: Provide Additional Details
                  </h2>
                  <WasteDetailsForm data={formData} onChange={setFormData} />
                </motion.div>
              )}

              {/* Analyze Button */}
              {uploadedFiles.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-center"
                >
                  <Button onClick={handleAnalyze} size="lg" className="group">
                    <Sparkles className="w-5 h-5 mr-2" />
                    <span>Analyze Waste with AI</span>
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Results View */}
          {viewMode === 'results' && analysisResult && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Action Buttons */}
              <div className="flex items-center justify-between">
                <Button onClick={handleStartOver} variant="outline">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Start Over
                </Button>
                <Button
                  onClick={() => setShowComparison(!showComparison)}
                  variant="outline"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  {showComparison ? 'Hide' : 'Show'} Comparison
                </Button>
              </div>

              {/* Best Recommendation */}
              <BestRecommendation
                recommendation={analysisResult.bestRecommendation}
                onProceed={() =>
                  handleSelectRecommendation(analysisResult.bestRecommendation)
                }
              />

              {/* Comparison View */}
              {showComparison && (
                <SustainabilityComparison recommendations={analysisResult.recommendations} />
              )}

              {/* All Recommendations */}
              <AIAnalysis
                recommendations={analysisResult.recommendations}
                onSelectRecommendation={handleSelectRecommendation}
              />
            </motion.div>
          )}

          {/* Details View */}
          {viewMode === 'details' && selectedRecommendation && (
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Back Button */}
              <Button onClick={() => setViewMode('results')} variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Results
              </Button>

              {/* Recommendation Details */}
              <BestRecommendation
                recommendation={selectedRecommendation}
                onProceed={() => {}}
              />

              {/* Action Steps */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-glass-lg p-8">
                <ActionSteps steps={selectedRecommendation.actionSteps} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Processing Overlay */}
        {isProcessing && <AIProcessing />}
      </Container>
    </div>
  );
}

// Made with Bob