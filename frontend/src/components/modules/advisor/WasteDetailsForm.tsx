/**
 * WasteDetailsForm Component
 * Form for collecting additional waste information
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Package,
  Ruler,
  MapPin,
  Star,
  Truck,
  FileText,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { fadeInUp } from '@/lib/utils/animations';
import { Select, SelectOption } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { WasteCategory, WasteCondition, QuantityUnit } from '@/types';

export interface WasteDetailsFormData {
  materialType: WasteCategory;
  quantity: number;
  unit: QuantityUnit;
  condition: WasteCondition;
  pickupAvailable: boolean;
  description: string;
}

export interface WasteDetailsFormProps {
  data: WasteDetailsFormData;
  onChange: (data: WasteDetailsFormData) => void;
  errors?: Partial<Record<keyof WasteDetailsFormData, string>>;
  className?: string;
}

// Material type options with icons
const materialOptions: SelectOption[] = [
  {
    value: WasteCategory.PLASTIC,
    label: 'Plastic',
    icon: <Package className="w-4 h-4 text-blue-500" />,
  },
  {
    value: WasteCategory.METAL,
    label: 'Metal',
    icon: <Package className="w-4 h-4 text-gray-500" />,
  },
  {
    value: WasteCategory.PAPER,
    label: 'Paper',
    icon: <FileText className="w-4 h-4 text-amber-500" />,
  },
  {
    value: WasteCategory.GLASS,
    label: 'Glass',
    icon: <Package className="w-4 h-4 text-cyan-500" />,
  },
  {
    value: WasteCategory.ELECTRONIC,
    label: 'Electronic',
    icon: <Package className="w-4 h-4 text-purple-500" />,
  },
  {
    value: WasteCategory.ORGANIC,
    label: 'Organic',
    icon: <Package className="w-4 h-4 text-green-500" />,
  },
  {
    value: WasteCategory.TEXTILE,
    label: 'Textile',
    icon: <Package className="w-4 h-4 text-pink-500" />,
  },
  {
    value: WasteCategory.CONSTRUCTION,
    label: 'Construction',
    icon: <Package className="w-4 h-4 text-orange-500" />,
  },
  {
    value: WasteCategory.CHEMICAL,
    label: 'Chemical',
    icon: <Package className="w-4 h-4 text-red-500" />,
  },
  {
    value: WasteCategory.OTHER,
    label: 'Other',
    icon: <Package className="w-4 h-4 text-neutral-500" />,
  },
];

// Unit options
const unitOptions: SelectOption[] = [
  { value: QuantityUnit.KG, label: 'Kilograms (kg)' },
  { value: QuantityUnit.TON, label: 'Tons' },
  { value: QuantityUnit.LITER, label: 'Liters' },
  { value: QuantityUnit.PIECE, label: 'Pieces' },
  { value: QuantityUnit.CUBIC_METER, label: 'Cubic Meters (m³)' },
];

// Condition options
const conditionOptions: SelectOption[] = [
  {
    value: WasteCondition.EXCELLENT,
    label: 'Excellent',
    icon: <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />,
  },
  {
    value: WasteCondition.GOOD,
    label: 'Good',
    icon: <Star className="w-4 h-4 text-green-500 fill-green-500" />,
  },
  {
    value: WasteCondition.FAIR,
    label: 'Fair',
    icon: <Star className="w-4 h-4 text-amber-500 fill-amber-500" />,
  },
  {
    value: WasteCondition.POOR,
    label: 'Poor',
    icon: <Star className="w-4 h-4 text-red-500" />,
  },
];

/**
 * WasteDetailsForm Component
 */
export const WasteDetailsForm: React.FC<WasteDetailsFormProps> = ({
  data,
  onChange,
  errors = {},
  className,
}) => {
  const handleChange = (field: keyof WasteDetailsFormData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <motion.div
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      className={cn('space-y-6', className)}
    >
      {/* Material Type */}
      <div>
        <Select
          label="Material Type"
          options={materialOptions}
          value={data.materialType}
          onChange={(value) => handleChange('materialType', value as WasteCategory)}
          placeholder="Select material type"
          searchable
          error={errors.materialType}
        />
      </div>

      {/* Quantity and Unit */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Input
            label="Quantity"
            type="number"
            value={data.quantity.toString()}
            onChange={(e) => handleChange('quantity', parseFloat(e.target.value) || 0)}
            placeholder="Enter quantity"
            min="0"
            step="0.1"
            error={errors.quantity}
          />
        </div>
        <div>
          <Select
            label="Unit"
            options={unitOptions}
            value={data.unit}
            onChange={(value) => handleChange('unit', value as QuantityUnit)}
            placeholder="Select unit"
            error={errors.unit}
          />
        </div>
      </div>

      {/* Condition */}
      <div>
        <Select
          label="Condition"
          options={conditionOptions}
          value={data.condition}
          onChange={(value) => handleChange('condition', value as WasteCondition)}
          placeholder="Select condition"
          error={errors.condition}
        />
      </div>

      {/* Location (Placeholder) */}
      <div>
        <Input
          label="Location (Optional)"
          type="text"
          placeholder="Enter your location"
          helperText="We'll use this to find nearby recycling centers and donation points"
        />
      </div>

      {/* Pickup Availability */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-neutral-700">
          Pickup Availability
        </label>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => handleChange('pickupAvailable', true)}
            className={cn(
              'flex-1 px-6 py-4 rounded-xl',
              'border-2 transition-all duration-200',
              'flex items-center justify-center gap-3',
              data.pickupAvailable
                ? 'border-primary-500 bg-primary-50 text-primary-700'
                : 'border-neutral-200 bg-white/50 text-neutral-600 hover:border-neutral-300'
            )}
          >
            <Truck className="w-5 h-5" />
            <span className="font-medium">Pickup Available</span>
          </button>
          <button
            type="button"
            onClick={() => handleChange('pickupAvailable', false)}
            className={cn(
              'flex-1 px-6 py-4 rounded-xl',
              'border-2 transition-all duration-200',
              'flex items-center justify-center gap-3',
              !data.pickupAvailable
                ? 'border-primary-500 bg-primary-50 text-primary-700'
                : 'border-neutral-200 bg-white/50 text-neutral-600 hover:border-neutral-300'
            )}
          >
            <MapPin className="w-5 h-5" />
            <span className="font-medium">Drop-off Only</span>
          </button>
        </div>
      </div>

      {/* Description */}
      <div>
        <Textarea
          label="Additional Details (Optional)"
          value={data.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Provide any additional information about the waste item..."
          maxLength={500}
          showCharCount
          autoResize
          rows={4}
          helperText="Include details like brand, model, defects, or special handling requirements"
        />
      </div>

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className={cn(
          'p-4 rounded-xl',
          'bg-primary-50/50 border border-primary-200',
          'flex items-start gap-3'
        )}
      >
        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
          <FileText className="w-4 h-4 text-primary-600" />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-primary-900 mb-1">
            Why we need this information
          </h4>
          <p className="text-xs text-primary-700 leading-relaxed">
            These details help our AI provide more accurate recommendations for managing
            your waste sustainably. The more information you provide, the better we can
            help you make an environmental impact.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WasteDetailsForm;

// Made with Bob