/**
 * Mock AI Advisor Service
 * Simulates AI waste analysis and recommendations
 */

import {
  WasteAnalysisRequest,
  WasteAnalysisResponse,
  AdvisorRecommendation,
  RecommendationType,
  EnvironmentalImpact,
  ActionStep,
  WasteCategory,
  WasteCondition,
  DifficultyLevel,
} from '@/types';

/**
 * Simulate AI processing delay
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Generate environmental impact based on recommendation type and material
 */
const generateEnvironmentalImpact = (
  type: RecommendationType,
  material: string
): EnvironmentalImpact => {
  const baseImpact = {
    [RecommendationType.REUSE]: { co2: 5, water: 100, energy: 15, landfill: 2 },
    [RecommendationType.REPAIR]: { co2: 3, water: 50, energy: 10, landfill: 1.5 },
    [RecommendationType.DONATE]: { co2: 4, water: 80, energy: 12, landfill: 1.8 },
    [RecommendationType.RECYCLE]: { co2: 2, water: 30, energy: 8, landfill: 1 },
    [RecommendationType.SELL]: { co2: 3.5, water: 60, energy: 11, landfill: 1.6 },
    [RecommendationType.UPCYCLE]: { co2: 4.5, water: 90, energy: 14, landfill: 2 },
    [RecommendationType.COMPOST]: { co2: 1, water: 10, energy: 3, landfill: 0.5 },
  };

  const impact = baseImpact[type] || { co2: 0, water: 0, energy: 0, landfill: 0 };
  const materialMultiplier = material.toLowerCase().includes('plastic') ? 1.5 : 1;

  const co2 = Math.round(impact.co2 * materialMultiplier * 10) / 10;
  const carMiles = Math.round(co2 * 2.5);
  
  return {
    co2Reduction: co2,
    waterSaved: Math.round(impact.water * materialMultiplier),
    energySaved: Math.round(impact.energy * materialMultiplier),
    landfillDiverted: Math.round(impact.landfill * materialMultiplier * 10) / 10,
    treesEquivalent: Math.round((impact.co2 * materialMultiplier) / 20 * 10) / 10,
    comparisonText: `Equal to ${carMiles} car miles not driven`,
  };
};

/**
 * Generate action steps based on recommendation type
 */
const generateActionSteps = (type: RecommendationType): ActionStep[] => {
  const steps: Record<RecommendationType, ActionStep[]> = {
    [RecommendationType.REUSE]: [
      {
        id: '1',
        order: 1,
        title: 'Clean and Inspect',
        description: 'Thoroughly clean the item and check for any damage',
        estimatedTime: '15 minutes',
        icon: 'check-circle',
      },
      {
        id: '2',
        order: 2,
        title: 'Find New Purpose',
        description: 'Identify how you can reuse this item in your daily life',
        estimatedTime: '10 minutes',
        icon: 'lightbulb',
      },
      {
        id: '3',
        order: 3,
        title: 'Store Properly',
        description: 'Keep the item in good condition for future use',
        estimatedTime: '5 minutes',
        icon: 'archive',
      },
    ],
    [RecommendationType.REPAIR]: [
      {
        id: '1',
        order: 1,
        title: 'Assess Damage',
        description: 'Identify what needs to be fixed and gather necessary tools',
        estimatedTime: '20 minutes',
        icon: 'search',
      },
      {
        id: '2',
        order: 2,
        title: 'Find Repair Guide',
        description: 'Search for repair tutorials or consult a professional',
        estimatedTime: '15 minutes',
        icon: 'book-open',
      },
      {
        id: '3',
        order: 3,
        title: 'Perform Repair',
        description: 'Fix the item following the guide or with professional help',
        estimatedTime: '1-2 hours',
        icon: 'wrench',
      },
      {
        id: '4',
        order: 4,
        title: 'Test Functionality',
        description: 'Ensure the item works properly after repair',
        estimatedTime: '10 minutes',
        icon: 'check',
      },
    ],
    [RecommendationType.DONATE]: [
      {
        id: '1',
        order: 1,
        title: 'Clean and Package',
        description: 'Clean the item thoroughly and package it appropriately',
        estimatedTime: '20 minutes',
        icon: 'package',
      },
      {
        id: '2',
        order: 2,
        title: 'Find Donation Center',
        description: 'Locate nearby charities or donation centers that accept this item',
        estimatedTime: '15 minutes',
        icon: 'map-pin',
      },
      {
        id: '3',
        order: 3,
        title: 'Schedule Drop-off',
        description: 'Arrange a convenient time to donate the item',
        estimatedTime: '5 minutes',
        icon: 'calendar',
      },
      {
        id: '4',
        order: 4,
        title: 'Get Receipt',
        description: 'Request a donation receipt for tax purposes',
        estimatedTime: '5 minutes',
        icon: 'file-text',
      },
    ],
    [RecommendationType.RECYCLE]: [
      {
        id: '1',
        order: 1,
        title: 'Check Recyclability',
        description: 'Verify that your local facility accepts this material',
        estimatedTime: '10 minutes',
        icon: 'info',
      },
      {
        id: '2',
        order: 2,
        title: 'Clean and Sort',
        description: 'Clean the item and separate by material type',
        estimatedTime: '15 minutes',
        icon: 'filter',
      },
      {
        id: '3',
        order: 3,
        title: 'Find Recycling Center',
        description: 'Locate the nearest recycling facility',
        estimatedTime: '10 minutes',
        icon: 'map',
      },
      {
        id: '4',
        order: 4,
        title: 'Drop Off',
        description: 'Take the item to the recycling center',
        estimatedTime: '30 minutes',
        icon: 'truck',
      },
    ],
    [RecommendationType.SELL]: [
      {
        id: '1',
        order: 1,
        title: 'Clean and Photograph',
        description: 'Clean the item and take high-quality photos',
        estimatedTime: '30 minutes',
        icon: 'camera',
      },
      {
        id: '2',
        order: 2,
        title: 'Research Price',
        description: 'Check similar items to determine fair market value',
        estimatedTime: '20 minutes',
        icon: 'dollar-sign',
      },
      {
        id: '3',
        order: 3,
        title: 'Create Listing',
        description: 'Post on marketplace platforms with detailed description',
        estimatedTime: '25 minutes',
        icon: 'edit',
      },
      {
        id: '4',
        order: 4,
        title: 'Arrange Sale',
        description: 'Communicate with buyers and arrange safe transaction',
        estimatedTime: 'Varies',
        icon: 'handshake',
      },
    ],
    [RecommendationType.UPCYCLE]: [
      {
        id: '1',
        order: 1,
        title: 'Find Inspiration',
        description: 'Search for creative upcycling ideas for this item',
        estimatedTime: '30 minutes',
        icon: 'sparkles',
      },
      {
        id: '2',
        order: 2,
        title: 'Gather Materials',
        description: 'Collect tools and additional materials needed',
        estimatedTime: '20 minutes',
        icon: 'shopping-bag',
      },
      {
        id: '3',
        order: 3,
        title: 'Transform Item',
        description: 'Follow your chosen upcycling project',
        estimatedTime: '2-4 hours',
        icon: 'scissors',
      },
    ],
    [RecommendationType.COMPOST]: [
      {
        id: '1',
        order: 1,
        title: 'Verify Compostability',
        description: 'Ensure the item is suitable for composting',
        estimatedTime: '5 minutes',
        icon: 'leaf',
      },
      {
        id: '2',
        order: 2,
        title: 'Prepare Material',
        description: 'Break down into smaller pieces if needed',
        estimatedTime: '10 minutes',
        icon: 'scissors',
      },
      {
        id: '3',
        order: 3,
        title: 'Add to Compost',
        description: 'Place in compost bin or take to composting facility',
        estimatedTime: '15 minutes',
        icon: 'trash-2',
      },
    ],
  };

  return steps[type] || [];
};

/**
 * Generate recommendations based on waste details
 */
const generateRecommendations = (
  request: WasteAnalysisRequest
): AdvisorRecommendation[] => {
  const { materialType, condition, quantity } = request;
  const recommendations: AdvisorRecommendation[] = [];

  // Determine which recommendations to include based on material and condition
  const material = materialType || WasteCategory.OTHER;
  const isElectronic = material === WasteCategory.ELECTRONIC;
  const isPlastic = material === WasteCategory.PLASTIC;
  const isOrganic = material === WasteCategory.ORGANIC;
  const isFabric = material === WasteCategory.TEXTILE;

  // REUSE recommendation
  if (condition === WasteCondition.GOOD || condition === WasteCondition.FAIR) {
    recommendations.push({
      id: `rec-${Date.now()}-1`,
      type: RecommendationType.REUSE,
      title: 'Reuse As-Is',
      description: 'This item is in good condition and can be used again for its original purpose or repurposed for a new use.',
      sustainabilityScore: condition === WasteCondition.GOOD ? 95 : 85,
      economicValue: quantity * 5,
      environmentalImpact: generateEnvironmentalImpact(RecommendationType.REUSE, material),
      actionSteps: generateActionSteps(RecommendationType.REUSE),
      pros: ['No processing needed', 'Extends product life', 'Zero waste'],
      cons: ['May require storage space', 'Limited to original function'],
      estimatedTime: '30 minutes',
      difficulty: DifficultyLevel.EASY,
      icon: 'refresh-cw',
    });
  }

  // REPAIR recommendation
  if ((condition === WasteCondition.FAIR || condition === WasteCondition.POOR) && !isOrganic) {
    recommendations.push({
      id: `rec-${Date.now()}-2`,
      type: RecommendationType.REPAIR,
      title: 'Repair and Restore',
      description: 'With some repairs, this item can be restored to working condition and continue serving its purpose.',
      sustainabilityScore: 88,
      economicValue: quantity * 8,
      environmentalImpact: generateEnvironmentalImpact(RecommendationType.REPAIR, material),
      actionSteps: generateActionSteps(RecommendationType.REPAIR),
      pros: ['Extends product life', 'Saves money', 'Reduces waste'],
      cons: ['Requires skills or professional help', 'May need parts'],
      estimatedTime: '2-3 hours',
      difficulty: DifficultyLevel.MODERATE,
      icon: 'wrench',
    });
  }

  // DONATE recommendation
  if (condition === WasteCondition.GOOD || condition === WasteCondition.FAIR) {
    recommendations.push({
      id: `rec-${Date.now()}-3`,
      type: RecommendationType.DONATE,
      title: 'Donate to Charity',
      description: 'This item can benefit others in need. Donation extends its useful life and supports your community.',
      sustainabilityScore: 90,
      economicValue: quantity * 3,
      environmentalImpact: generateEnvironmentalImpact(RecommendationType.DONATE, material),
      actionSteps: generateActionSteps(RecommendationType.DONATE),
      pros: ['Helps community', 'Tax deductible', 'Easy process'],
      cons: ['No monetary return', 'Need to find donation center'],
      estimatedTime: '1 hour',
      difficulty: DifficultyLevel.EASY,
      icon: 'heart',
    });
  }

  // RECYCLE recommendation
  if (!isOrganic) {
    recommendations.push({
      id: `rec-${Date.now()}-4`,
      type: RecommendationType.RECYCLE,
      title: 'Recycle Materials',
      description: 'The materials in this item can be processed and transformed into new products.',
      sustainabilityScore: isPlastic ? 70 : 75,
      economicValue: quantity * 1,
      environmentalImpact: generateEnvironmentalImpact(RecommendationType.RECYCLE, material),
      actionSteps: generateActionSteps(RecommendationType.RECYCLE),
      pros: ['Recovers materials', 'Reduces virgin resource use', 'Widely available'],
      cons: ['Requires processing', 'Not all materials accepted', 'Lower value'],
      estimatedTime: '45 minutes',
      difficulty: DifficultyLevel.EASY,
      icon: 'recycle',
    });
  }

  // SELL recommendation
  if ((condition === WasteCondition.GOOD || condition === WasteCondition.EXCELLENT) && !isOrganic) {
    recommendations.push({
      id: `rec-${Date.now()}-5`,
      type: RecommendationType.SELL,
      title: 'Sell Online',
      description: 'This item has market value. Selling it provides economic benefit while keeping it in use.',
      sustainabilityScore: 85,
      economicValue: quantity * 15,
      environmentalImpact: generateEnvironmentalImpact(RecommendationType.SELL, material),
      actionSteps: generateActionSteps(RecommendationType.SELL),
      pros: ['Generates income', 'Extends product life', 'Easy online platforms'],
      cons: ['Takes time to sell', 'Requires photos and listing', 'May need shipping'],
      estimatedTime: '2 hours',
      difficulty: DifficultyLevel.MODERATE,
      icon: 'dollar-sign',
    });
  }

  // UPCYCLE recommendation
  if (isFabric || isPlastic) {
    recommendations.push({
      id: `rec-${Date.now()}-6`,
      type: RecommendationType.UPCYCLE,
      title: 'Creative Upcycling',
      description: 'Transform this item into something new and useful through creative upcycling.',
      sustainabilityScore: 92,
      economicValue: quantity * 10,
      environmentalImpact: generateEnvironmentalImpact(RecommendationType.UPCYCLE, material),
      actionSteps: generateActionSteps(RecommendationType.UPCYCLE),
      pros: ['Creates unique items', 'Adds value', 'Creative outlet'],
      cons: ['Requires creativity', 'Time-consuming', 'May need materials'],
      estimatedTime: '3-5 hours',
      difficulty: DifficultyLevel.DIFFICULT,
      icon: 'sparkles',
    });
  }

  // COMPOST recommendation
  if (isOrganic) {
    recommendations.push({
      id: `rec-${Date.now()}-7`,
      type: RecommendationType.COMPOST,
      title: 'Compost Organics',
      description: 'This organic material can be composted to create nutrient-rich soil.',
      sustainabilityScore: 80,
      economicValue: quantity * 0.5,
      environmentalImpact: generateEnvironmentalImpact(RecommendationType.COMPOST, material),
      actionSteps: generateActionSteps(RecommendationType.COMPOST),
      pros: ['Creates nutrient-rich soil', 'Reduces methane', 'Natural process'],
      cons: ['Requires compost bin', 'Takes time to decompose', 'Limited to organics'],
      estimatedTime: '30 minutes',
      difficulty: DifficultyLevel.EASY,
      icon: 'leaf',
    });
  }

  // Sort by sustainability score
  return recommendations.sort((a, b) => b.sustainabilityScore - a.sustainabilityScore);
};

/**
 * Analyze waste and provide AI recommendations
 */
export const analyzeWaste = async (
  request: WasteAnalysisRequest
): Promise<WasteAnalysisResponse> => {
  // Simulate AI processing time
  await delay(2500);

  const recommendations = generateRecommendations(request);
  const bestRecommendation = recommendations[0];

  // Calculate total environmental impact
  const totalImpact = recommendations.reduce(
    (acc, rec) => ({
      co2Reduction: acc.co2Reduction + rec.environmentalImpact.co2Reduction,
      waterSaved: acc.waterSaved + rec.environmentalImpact.waterSaved,
      energySaved: acc.energySaved + rec.environmentalImpact.energySaved,
      landfillDiverted: acc.landfillDiverted + rec.environmentalImpact.landfillDiverted,
      treesEquivalent: acc.treesEquivalent + rec.environmentalImpact.treesEquivalent,
      comparisonText: '', // Will be set after reduction
    }),
    { co2Reduction: 0, waterSaved: 0, energySaved: 0, landfillDiverted: 0, treesEquivalent: 0, comparisonText: '' }
  );

  // Add comparison text based on total CO2
  const totalCarMiles = Math.round(totalImpact.co2Reduction * 2.5);
  totalImpact.comparisonText = `Equal to ${totalCarMiles} car miles not driven`;

  return {
    id: `analysis-${Date.now()}`,
    recommendations,
    bestRecommendation,
    overallImpact: totalImpact,
    processingTime: 2500,
    confidence: 0.92,
  };
};

/**
 * Get comparison data for all recommendations
 */
export const getRecommendationComparison = (
  recommendations: AdvisorRecommendation[]
) => {
  return recommendations.map((rec) => ({
    type: rec.type,
    title: rec.title,
    sustainabilityScore: rec.sustainabilityScore,
    economicValue: rec.economicValue,
    environmentalImpact: rec.environmentalImpact,
    easeOfImplementation: rec.estimatedTime.includes('hour') ? 60 : 80,
    timeRequired: rec.estimatedTime,
  }));
};

// Made with Bob