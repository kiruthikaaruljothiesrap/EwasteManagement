import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export interface ClassificationResult {
  category: string;
  type: 'REUSE' | 'REPAIR' | 'REFURBISH' | 'RECYCLE' | 'SAFE_DISPOSAL' | 'HAZARDOUS';
  confidence: number;
  reason: string;
  recommendedAction: string;
  hazardLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  hazardDetails: string[];
  estimatedMin: number;
  estimatedMax: number;
}

export const classifyEwasteImage = async (
  categoryHint: string,
  conditionHint: string,
  imageBase64?: string
): Promise<ClassificationResult> => {
  if (GEMINI_KEY) {
    try {
      const genAI = new GoogleGenerativeAI(GEMINI_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const prompt = `Analyze this electronic waste item (Category: ${categoryHint}, Condition: ${conditionHint}).
Return a JSON object strictly matching this format:
{
  "category": "${categoryHint}",
  "type": "REUSE" | "REPAIR" | "REFURBISH" | "RECYCLE" | "SAFE_DISPOSAL" | "HAZARDOUS",
  "confidence": 0.95,
  "reason": "Detailed scientific reason",
  "recommendedAction": "Action steps",
  "hazardLevel": "LOW" | "MEDIUM" | "HIGH" | "CRITICAL",
  "hazardDetails": ["Hazard 1", "Hazard 2"],
  "estimatedMin": 1500,
  "estimatedMax": 3500
}`;

      let result;
      if (imageBase64) {
        const imagePart = {
          inlineData: {
            data: imageBase64.split(',')[1] || imageBase64,
            mimeType: 'image/jpeg',
          },
        };
        result = await model.generateContent([prompt, imagePart]);
      } else {
        result = await model.generateContent(prompt);
      }

      const text = result.response.text();
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (err) {
      console.warn('Gemini API call failed or unconfigured, falling back to smart rule-based classifier:', err);
    }
  }

  // Smart Rule-Based Fallback Classifier
  let type: ClassificationResult['type'] = 'RECYCLE';
  let confidence = 0.91;
  let reason = 'Item components contain valuable recoverable metals and plastics.';
  let recommendedAction = 'Process via certified e-waste recycling center for material extraction.';
  let hazardLevel: ClassificationResult['hazardLevel'] = 'LOW';
  let hazardDetails: string[] = [];

  if (conditionHint === 'WORKING') {
    type = 'REUSE';
    confidence = 0.96;
    reason = 'Full working state allows direct secondary market resale or educational donation.';
    recommendedAction = 'List for Sell or Donate to extend product lifespan.';
  } else if (conditionHint === 'PARTIALLY_WORKING') {
    type = 'REPAIR';
    confidence = 0.89;
    reason = 'Modular components can be replaced or serviced to restore full utility.';
    recommendedAction = 'Send to local certified vendor for refurbishment and repair.';
  }

  if (['Battery', 'Circuit Board'].includes(categoryHint)) {
    type = 'HAZARDOUS';
    hazardLevel = 'HIGH';
    hazardDetails = ['Contains Lithium-Ion/Lead Acid', 'Fire hazard if damaged', 'Toxic heavy metal risk'];
    reason = 'Contains toxic heavy metals (Lithium, Cadmium, Lead) requiring mandatory containment.';
    recommendedAction = 'Do not dismantle! Hand over directly to authorized dangerous-waste facility.';
  } else if (['Television', 'Refrigerator', 'Air Conditioner'].includes(categoryHint)) {
    hazardLevel = 'CRITICAL';
    hazardDetails = ['High pressure CFC/HCFC refrigerants', 'Cathode ray tube glass lead', 'Capacitor discharge risk'];
  } else if (['Printer', 'Computer'].includes(categoryHint)) {
    hazardLevel = 'MEDIUM';
    hazardDetails = ['Fine toner dust respiratory hazard', 'Flame retardant resins'];
  }

  // Value calculation estimate
  let baseVal = 1000;
  if (categoryHint === 'Laptop') baseVal = 4000;
  if (categoryHint === 'Mobile Phone') baseVal = 2500;
  if (categoryHint === 'Television') baseVal = 2000;
  if (categoryHint === 'Refrigerator') baseVal = 3500;

  const minVal = Math.round(baseVal * (conditionHint === 'WORKING' ? 1.0 : conditionHint === 'PARTIALLY_WORKING' ? 0.6 : 0.3));
  const maxVal = Math.round(minVal * 1.4);

  return {
    category: categoryHint,
    type,
    confidence,
    reason,
    recommendedAction,
    hazardLevel,
    hazardDetails,
    estimatedMin: minVal,
    estimatedMax: maxVal,
  };
};
