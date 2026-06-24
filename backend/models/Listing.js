const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, required: true },
  zipCode: { type: String, required: true },
  coordinates: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  }
}, { _id: false });

const aiClassificationSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: ['plastic', 'metal', 'paper', 'glass', 'electronic', 'organic', 'textile', 'construction', 'chemical', 'other']
  },
  confidence: { type: Number, min: 0, max: 1 },
  subCategories: [{
    name: String,
    confidence: { type: Number, min: 0, max: 1 }
  }],
  recyclability: { type: Number, min: 0, max: 100 },
  potentialValue: Number,
  suggestions: [String]
}, { _id: false });

const listingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  category: {
    type: String,
    required: true,
    enum: ['plastic', 'metal', 'paper', 'glass', 'electronic', 'organic', 'textile', 'construction', 'chemical', 'other']
  },
  subCategory: String,
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  unit: {
    type: String,
    required: true,
    enum: ['kg', 'ton', 'liter', 'piece', 'cubic_meter']
  },
  condition: {
    type: String,
    required: true,
    enum: ['excellent', 'good', 'fair', 'poor']
  },
  images: [String],
  location: {
    type: locationSchema,
    required: true
  },
  price: {
    type: Number,
    min: 0
  },
  priceType: {
    type: String,
    required: true,
    enum: ['free', 'fixed', 'negotiable'],
    default: 'free'
  },
  availability: {
    type: String,
    enum: ['available', 'pending', 'reserved', 'sold'],
    default: 'available'
  },
  pickupOptions: [{
    type: String,
    enum: ['self_pickup', 'delivery', 'both']
  }],
  tags: [String],
  aiClassification: aiClassificationSchema,
  views: {
    type: Number,
    default: 0
  },
  favorites: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'expired', 'deleted'],
    default: 'active'
  },
  expiresAt: Date
}, {
  timestamps: true
});

// Transform output to match frontend types
listingSchema.set('toJSON', {
  transform: function(doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Listing', listingSchema);

// Made with Bob
