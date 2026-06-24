const mongoose = require('mongoose');

const environmentalImpactSchema = new mongoose.Schema({
  co2Reduction: Number,
  waterSaved: Number,
  energySaved: Number,
  landfillDiverted: Number,
  treesEquivalent: Number,
  comparisonText: String
}, { _id: false });

const actionStepSchema = new mongoose.Schema({
  order: Number,
  title: String,
  description: String,
  icon: String,
  estimatedTime: String,
  requiredResources: [String],
  tips: [String]
}, { _id: false });

const recommendationSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['reuse', 'repair', 'donate', 'recycle', 'sell', 'compost', 'upcycle']
  },
  title: String,
  description: String,
  sustainabilityScore: Number,
  economicValue: Number,
  environmentalImpact: environmentalImpactSchema,
  actionSteps: [actionStepSchema],
  pros: [String],
  cons: [String],
  estimatedTime: String,
  difficulty: {
    type: String,
    enum: ['easy', 'moderate', 'difficult']
  },
  icon: String
}, { _id: false });

const analysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  materialType: {
    type: String,
    enum: ['plastic', 'metal', 'paper', 'glass', 'electronic', 'organic', 'textile', 'construction', 'chemical', 'other']
  },
  quantity: Number,
  unit: String,
  condition: String,
  recommendations: [recommendationSchema],
  bestRecommendation: recommendationSchema,
  overallImpact: environmentalImpactSchema,
  processingTime: Number,
  confidence: Number,
  images: [String]
}, {
  timestamps: true
});

// Transform output to match frontend types
analysisSchema.set('toJSON', {
  transform: function(doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Analysis', analysisSchema);

// Made with Bob
