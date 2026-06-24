/**
 * Core Type Definitions for EcoLoop AI
 * Based on Technical Specification
 */

// ============================================================================
// User Types
// ============================================================================

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  location: Location;
  verified: boolean;
  rating: number;
  totalTransactions: number;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserRole {
  GENERATOR = 'generator',
  SEEKER = 'seeker',
  BOTH = 'both',
  ADMIN = 'admin',
}

export interface Location {
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

// ============================================================================
// Waste Listing Types
// ============================================================================

export interface WasteListing {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: WasteCategory;
  subCategory?: string;
  quantity: number;
  unit: QuantityUnit;
  condition: WasteCondition;
  images: string[];
  location: Location;
  price?: number;
  priceType: PriceType;
  availability: AvailabilityStatus;
  pickupOptions: PickupOption[];
  tags: string[];
  aiClassification?: AIClassification;
  views: number;
  favorites: number;
  status: ListingStatus;
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date;
}

export enum WasteCategory {
  PLASTIC = 'plastic',
  METAL = 'metal',
  PAPER = 'paper',
  GLASS = 'glass',
  ELECTRONIC = 'electronic',
  ORGANIC = 'organic',
  TEXTILE = 'textile',
  CONSTRUCTION = 'construction',
  CHEMICAL = 'chemical',
  OTHER = 'other',
}

export enum QuantityUnit {
  KG = 'kg',
  TON = 'ton',
  LITER = 'liter',
  PIECE = 'piece',
  CUBIC_METER = 'cubic_meter',
}

export enum WasteCondition {
  EXCELLENT = 'excellent',
  GOOD = 'good',
  FAIR = 'fair',
  POOR = 'poor',
}

export enum PriceType {
  FREE = 'free',
  FIXED = 'fixed',
  NEGOTIABLE = 'negotiable',
}

export enum AvailabilityStatus {
  AVAILABLE = 'available',
  PENDING = 'pending',
  RESERVED = 'reserved',
  SOLD = 'sold',
}

export enum PickupOption {
  SELF_PICKUP = 'self_pickup',
  DELIVERY = 'delivery',
  BOTH = 'both',
}

export enum ListingStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  EXPIRED = 'expired',
  DELETED = 'deleted',
}

export interface AIClassification {
  category: WasteCategory;
  confidence: number;
  subCategories: Array<{
    name: string;
    confidence: number;
  }>;
  recyclability: number;
  potentialValue: number;
  suggestions: string[];
}

// ============================================================================
// Transaction Types
// ============================================================================

export interface Transaction {
  id: string;
  listingId: string;
  buyerId: string;
  sellerId: string;
  quantity: number;
  price: number;
  status: TransactionStatus;
  paymentMethod?: PaymentMethod;
  paymentStatus: PaymentStatus;
  pickupDetails?: PickupDetails;
  rating?: Rating;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export enum TransactionStatus {
  INITIATED = 'initiated',
  ACCEPTED = 'accepted',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  DISPUTED = 'disputed',
}

export enum PaymentMethod {
  CASH = 'cash',
  CARD = 'card',
  BANK_TRANSFER = 'bank_transfer',
  WALLET = 'wallet',
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  REFUNDED = 'refunded',
  FAILED = 'failed',
}

export interface PickupDetails {
  date: Date;
  timeSlot: string;
  address: string;
  contactPerson: string;
  contactPhone: string;
  notes?: string;
}

export interface Rating {
  score: number;
  comment?: string;
  createdAt: Date;
}

// ============================================================================
// Match Types
// ============================================================================

export interface Match {
  id: string;
  userId: string;
  listingId: string;
  score: number;
  reasons: MatchReason[];
  status: MatchStatus;
  createdAt: Date;
  viewedAt?: Date;
  dismissedAt?: Date;
}

export interface MatchReason {
  type: MatchReasonType;
  weight: number;
  description: string;
}

export enum MatchReasonType {
  CATEGORY = 'category',
  LOCATION = 'location',
  PRICE = 'price',
  QUANTITY = 'quantity',
  TIMING = 'timing',
  HISTORY = 'history',
}

export enum MatchStatus {
  NEW = 'new',
  VIEWED = 'viewed',
  INTERESTED = 'interested',
  DISMISSED = 'dismissed',
}

// ============================================================================
// Impact Metrics Types
// ============================================================================

export interface ImpactMetrics {
  userId: string;
  totalWasteDiverted: number; // in kg
  co2Saved: number; // in kg
  treesEquivalent: number;
  waterSaved: number; // in liters
  energySaved: number; // in kWh
  landfillSpaceSaved: number; // in cubic meters
  totalTransactions: number;
  totalRevenue: number;
  period: MetricsPeriod;
  breakdown: CategoryBreakdown[];
  updatedAt: Date;
}

export enum MetricsPeriod {
  ALL_TIME = 'all_time',
  YEAR = 'year',
  MONTH = 'month',
  WEEK = 'week',
}

export interface CategoryBreakdown {
  category: WasteCategory;
  quantity: number;
  percentage: number;
  impact: {
    co2Saved: number;
    revenue: number;
  };
}

// ============================================================================
// Notification Types
// ============================================================================

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, any>;
  read: boolean;
  createdAt: Date;
}

export enum NotificationType {
  NEW_MATCH = 'new_match',
  NEW_MESSAGE = 'new_message',
  OFFER_RECEIVED = 'offer_received',
  OFFER_ACCEPTED = 'offer_accepted',
  TRANSACTION_UPDATE = 'transaction_update',
  LISTING_EXPIRED = 'listing_expired',
  SYSTEM = 'system',
}

// ============================================================================
// Message Types
// ============================================================================

export interface Conversation {
  id: string;
  participants: string[];
  listingId?: string;
  lastMessage?: Message;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  type: MessageType;
  attachments?: Attachment[];
  read: boolean;
  createdAt: Date;
}

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  OFFER = 'offer',
  SYSTEM = 'system',
}

export interface Attachment {
  id: string;
  type: string;
  url: string;
  name: string;
  size: number;
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: PaginationMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// ============================================================================
// Filter & Search Types
// ============================================================================

export interface ListingFilters {
  category?: WasteCategory[];
  priceRange?: {
    min: number;
    max: number;
  };
  location?: {
    lat: number;
    lng: number;
    radius: number; // in km
  };
  condition?: WasteCondition[];
  availability?: AvailabilityStatus[];
  sortBy?: SortOption;
  sortOrder?: 'asc' | 'desc';
}

export enum SortOption {
  RELEVANCE = 'relevance',
  DATE = 'date',
  PRICE = 'price',
  DISTANCE = 'distance',
  POPULARITY = 'popularity',
}

export interface SearchQuery {
  query: string;
  filters?: ListingFilters;
  page?: number;
  limit?: number;
}

// ============================================================================
// AI Advisor Types
// ============================================================================

export interface WasteAnalysisRequest {
  images: File[];
  materialType?: WasteCategory;
  quantity: number;
  unit: QuantityUnit;
  location?: Location;
  condition: WasteCondition;
  pickupAvailable: boolean;
  description?: string;
}

export interface WasteAnalysisResponse {
  id: string;
  recommendations: AdvisorRecommendation[];
  bestRecommendation: AdvisorRecommendation;
  overallImpact: EnvironmentalImpact;
  processingTime: number;
  confidence: number;
}

export interface AdvisorRecommendation {
  id: string;
  type: RecommendationType;
  title: string;
  description: string;
  sustainabilityScore: number; // 0-100
  economicValue: number;
  environmentalImpact: EnvironmentalImpact;
  actionSteps: ActionStep[];
  pros: string[];
  cons: string[];
  estimatedTime: string;
  difficulty: DifficultyLevel;
  icon: string;
}

export enum RecommendationType {
  REUSE = 'reuse',
  REPAIR = 'repair',
  DONATE = 'donate',
  RECYCLE = 'recycle',
  SELL = 'sell',
  COMPOST = 'compost',
  UPCYCLE = 'upcycle',
}

export enum DifficultyLevel {
  EASY = 'easy',
  MODERATE = 'moderate',
  DIFFICULT = 'difficult',
}

export interface EnvironmentalImpact {
  co2Reduction: number; // in kg
  waterSaved: number; // in liters
  energySaved: number; // in kWh
  landfillDiverted: number; // in kg
  treesEquivalent: number;
  comparisonText: string; // e.g., "Equal to 50 car miles"
}

export interface ActionStep {
  id: string;
  order: number;
  title: string;
  description: string;
  icon?: string;
  estimatedTime?: string;
  requiredResources?: string[];
  tips?: string[];
  completed?: boolean;
}

export interface SustainabilityComparison {
  recommendations: AdvisorRecommendation[];
  metrics: ComparisonMetric[];
}

export interface ComparisonMetric {
  name: string;
  unit: string;
  values: {
    recommendationId: string;
    value: number;
  }[];
}

// Made with Bob
