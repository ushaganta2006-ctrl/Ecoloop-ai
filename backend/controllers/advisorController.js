const { GoogleGenerativeAI } = require('@google/generative-ai');
const Analysis = require('../models/Analysis');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Calculate environmental impact based on material type and quantity
const calculateImpact = (materialType, quantity, unit) => {
  // Convert to kg for standardization
  let quantityInKg = quantity;
  if (unit === 'ton') quantityInKg = quantity * 1000;
  else if (unit === 'liter') quantityInKg = quantity * 0.5; // Approximate
  else if (unit === 'piece') quantityInKg = quantity * 0.1; // Approximate
  else if (unit === 'cubic_meter') quantityInKg = quantity * 100; // Approximate

  // Impact factors per kg by material type
  const impactFactors = {
    plastic: { co2: 2.5, water: 180, energy: 12, trees: 0.02 },
    metal: { co2: 3.8, water: 250, energy: 18, trees: 0.03 },
    paper: { co2: 1.2, water: 120, energy: 8, trees: 0.015 },
    glass: { co2: 0.8, water: 80, energy: 6, trees: 0.01 },
    electronic: { co2: 5.5, water: 400, energy: 25, trees: 0.05 },
    organic: { co2: 0.3, water: 20, energy: 2, trees: 0.005 },
    textile: { co2: 2.0, water: 200, energy: 10, trees: 0.02 },
    construction: { co2: 1.5, water: 100, energy: 9, trees: 0.015 },
    chemical: { co2: 4.0, water: 300, energy: 20, trees: 0.04 },
    other: { co2: 1.0, water: 100, energy: 7, trees: 0.01 }
  };

  const factors = impactFactors[materialType] || impactFactors.other;

  return {
    co2Reduction: parseFloat((quantityInKg * factors.co2).toFixed(2)),
    waterSaved: parseFloat((quantityInKg * factors.water).toFixed(2)),
    energySaved: parseFloat((quantityInKg * factors.energy).toFixed(2)),
    landfillDiverted: parseFloat(quantityInKg.toFixed(2)),
    treesEquivalent: parseFloat((quantityInKg * factors.trees).toFixed(2)),
    comparisonText: `Equal to ${Math.round(quantityInKg * factors.co2 / 0.4)} car miles`
  };
};

// @desc    Analyze waste and get AI recommendations
// @route   POST /api/advisor/analyze
// @access  Private
const analyzeWaste = async (req, res) => {
  const startTime = Date.now();

  try {
    const { materialType, quantity, unit, condition, pickupAvailable, description } = req.body;

    // Validate required fields
    if (!materialType || !quantity || !unit || !condition) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_INPUT',
          message: 'Missing required fields: materialType, quantity, unit, condition'
        }
      });
    }

    // Calculate overall impact
    const overallImpact = calculateImpact(materialType, quantity, unit);

    // Build Gemini prompt
    const prompt = `You are an expert waste management advisor. Analyze the following waste and provide detailed recommendations.

Waste Details:
- Material Type: ${materialType}
- Quantity: ${quantity} ${unit}
- Condition: ${condition}
- Pickup Available: ${pickupAvailable ? 'Yes' : 'No'}
- Description: ${description || 'Not provided'}

Provide 3-5 recommendations in JSON format with the following structure:
{
  "recommendations": [
    {
      "type": "reuse|repair|donate|recycle|sell|compost|upcycle",
      "title": "Brief title",
      "description": "Detailed description (2-3 sentences)",
      "sustainabilityScore": 0-100,
      "economicValue": estimated value in USD,
      "actionSteps": [
        {
          "order": 1,
          "title": "Step title",
          "description": "Step description",
          "icon": "emoji or icon name",
          "estimatedTime": "time estimate"
        }
      ],
      "pros": ["pro 1", "pro 2", "pro 3"],
      "cons": ["con 1", "con 2"],
      "estimatedTime": "overall time estimate",
      "difficulty": "easy|moderate|difficult",
      "icon": "emoji or icon name"
    }
  ]
}

Focus on practical, actionable recommendations. Consider the material type, quantity, and condition.`;

    // Call Gemini API
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse JSON from response
    let aiResponse;
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      aiResponse = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      // Fallback recommendations if parsing fails
      aiResponse = {
        recommendations: [
          {
            type: 'recycle',
            title: 'Recycle at Local Facility',
            description: `Recycle your ${materialType} waste at a certified recycling facility. This is the most environmentally responsible option for this material type.`,
            sustainabilityScore: 85,
            economicValue: quantity * 0.5,
            actionSteps: [
              {
                order: 1,
                title: 'Find Recycling Center',
                description: 'Locate the nearest recycling facility that accepts this material',
                icon: '📍',
                estimatedTime: '10 minutes'
              },
              {
                order: 2,
                title: 'Prepare Materials',
                description: 'Clean and sort materials according to facility requirements',
                icon: '🧹',
                estimatedTime: '15 minutes'
              },
              {
                order: 3,
                title: 'Drop Off',
                description: 'Transport materials to the recycling center',
                icon: '🚗',
                estimatedTime: '30 minutes'
              }
            ],
            pros: ['Environmentally friendly', 'Reduces landfill waste', 'May receive payment'],
            cons: ['Requires transportation', 'Time investment'],
            estimatedTime: '1 hour',
            difficulty: 'easy',
            icon: '♻️'
          }
        ]
      };
    }

    // Add IDs and calculate individual impacts for each recommendation
    const recommendations = aiResponse.recommendations.map((rec, index) => {
      const impactMultiplier = rec.sustainabilityScore / 100;
      return {
        id: `rec_${Date.now()}_${index}`,
        ...rec,
        environmentalImpact: {
          co2Reduction: parseFloat((overallImpact.co2Reduction * impactMultiplier).toFixed(2)),
          waterSaved: parseFloat((overallImpact.waterSaved * impactMultiplier).toFixed(2)),
          energySaved: parseFloat((overallImpact.energySaved * impactMultiplier).toFixed(2)),
          landfillDiverted: parseFloat((overallImpact.landfillDiverted * impactMultiplier).toFixed(2)),
          treesEquivalent: parseFloat((overallImpact.treesEquivalent * impactMultiplier).toFixed(2)),
          comparisonText: `Equal to ${Math.round(overallImpact.co2Reduction * impactMultiplier / 0.4)} car miles`
        },
        actionSteps: rec.actionSteps.map((step, stepIndex) => ({
          id: `step_${Date.now()}_${index}_${stepIndex}`,
          ...step
        }))
      };
    });

    // Find best recommendation (highest sustainability score)
    const bestRecommendation = recommendations.reduce((best, current) => 
      current.sustainabilityScore > best.sustainabilityScore ? current : best
    );

    const processingTime = Date.now() - startTime;

    // Save analysis to database
    const analysis = await Analysis.create({
      userId: req.user._id,
      materialType,
      quantity,
      unit,
      condition,
      recommendations,
      bestRecommendation,
      overallImpact,
      processingTime,
      confidence: 0.85,
      images: req.files ? req.files.map(f => f.path) : []
    });

    res.json({
      success: true,
      data: {
        id: analysis.id,
        recommendations,
        bestRecommendation,
        overallImpact,
        processingTime,
        confidence: 0.85
      }
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'ANALYSIS_FAILED',
        message: error.message || 'Failed to analyze waste'
      }
    });
  }
};

module.exports = {
  analyzeWaste
};

// Made with Bob
