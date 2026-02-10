import { SensorValues } from "@/hooks/useSensorState";

export interface FarmerInputs {
  soilType: string;
  crop: string;
  season: string;
  irrigation: string;
  fieldSize: string;
}

export interface CropRecommendation {
  crop: string;
  suitabilityScore: number; // 0-100
  soilTypes: string[];
  seasons: string[];
  phRange: [number, number];
  moistureRange: [number, number];
  tempRange: [number, number];
  npk: string;
  waterNeed: string;
  irrigationMethods: string[];
  recommendations: string[];
  warnings: string[];
}

const cropDatabase: Omit<CropRecommendation, "suitabilityScore" | "recommendations" | "warnings">[] = [
  {
    crop: "Rice (Paddy)",
    soilTypes: ["Clay", "Loam", "Alluvial"],
    seasons: ["Kharif (Monsoon)"],
    phRange: [5.0, 6.5],
    moistureRange: [60, 100],
    tempRange: [20, 35],
    npk: "N: 120 | P: 60 | K: 40 kg/ha",
    waterNeed: "High – Flooded fields",
    irrigationMethods: ["Flood", "Furrow"],
  },
  {
    crop: "Maize (Corn)",
    soilTypes: ["Sandy", "Loam", "Alluvial"],
    seasons: ["Kharif (Monsoon)", "Rabi (Winter)"],
    phRange: [5.8, 7.0],
    moistureRange: [30, 55],
    tempRange: [18, 32],
    npk: "N: 150 | P: 75 | K: 50 kg/ha",
    waterNeed: "Medium – Drip or sprinkler",
    irrigationMethods: ["Drip", "Sprinkler", "Furrow"],
  },
  {
    crop: "Cotton",
    soilTypes: ["Black", "Clay", "Loam"],
    seasons: ["Kharif (Monsoon)"],
    phRange: [6.0, 7.5],
    moistureRange: [25, 50],
    tempRange: [21, 35],
    npk: "N: 100 | P: 50 | K: 50 kg/ha",
    waterNeed: "Medium – Furrow irrigation",
    irrigationMethods: ["Furrow", "Drip"],
  },
  {
    crop: "Wheat",
    soilTypes: ["Loam", "Clay", "Alluvial"],
    seasons: ["Rabi (Winter)"],
    phRange: [6.0, 7.5],
    moistureRange: [30, 50],
    tempRange: [10, 25],
    npk: "N: 120 | P: 60 | K: 40 kg/ha",
    waterNeed: "Medium – Sprinkler or flood",
    irrigationMethods: ["Sprinkler", "Flood", "Furrow"],
  },
  {
    crop: "Sugarcane",
    soilTypes: ["Loam", "Clay", "Alluvial", "Black"],
    seasons: ["Kharif (Monsoon)", "Zaid (Summer)"],
    phRange: [5.5, 7.5],
    moistureRange: [45, 75],
    tempRange: [20, 38],
    npk: "N: 250 | P: 100 | K: 120 kg/ha",
    waterNeed: "High – Furrow or drip",
    irrigationMethods: ["Furrow", "Drip", "Flood"],
  },
  {
    crop: "Soybean",
    soilTypes: ["Loam", "Sandy", "Black"],
    seasons: ["Kharif (Monsoon)"],
    phRange: [6.0, 7.0],
    moistureRange: [30, 55],
    tempRange: [20, 30],
    npk: "N: 20 | P: 80 | K: 40 kg/ha",
    waterNeed: "Medium – Rainfed or sprinkler",
    irrigationMethods: ["Rainfed", "Sprinkler", "Drip"],
  },
];

function rangeScore(value: number, min: number, max: number): number {
  if (value >= min && value <= max) return 100;
  const dist = value < min ? min - value : value - max;
  const range = max - min || 1;
  return Math.max(0, 100 - (dist / range) * 80);
}

export function getRecommendations(
  sensorValues: SensorValues,
  farmerInputs: FarmerInputs
): CropRecommendation[] {
  return cropDatabase
    .map((crop) => {
      let score = 0;
      let factors = 0;
      const recommendations: string[] = [];
      const warnings: string[] = [];

      // pH score
      const phScore = rangeScore(sensorValues.ph, crop.phRange[0], crop.phRange[1]);
      score += phScore;
      factors++;
      if (phScore < 50) {
        if (sensorValues.ph < crop.phRange[0]) warnings.push(`Soil pH ${sensorValues.ph} is too acidic. ${crop.crop} needs ${crop.phRange[0]}–${crop.phRange[1]}. Apply lime.`);
        else warnings.push(`Soil pH ${sensorValues.ph} is too alkaline. ${crop.crop} needs ${crop.phRange[0]}–${crop.phRange[1]}. Add sulfur/gypsum.`);
      } else if (phScore < 80) {
        recommendations.push(`pH ${sensorValues.ph} is acceptable but adjusting toward ${crop.phRange[0]}–${crop.phRange[1]} will improve yield.`);
      }

      // Moisture score
      const moistScore = rangeScore(sensorValues.moisture, crop.moistureRange[0], crop.moistureRange[1]);
      score += moistScore;
      factors++;
      if (moistScore < 50) {
        if (sensorValues.moisture < crop.moistureRange[0]) warnings.push(`Moisture ${sensorValues.moisture}% is low. ${crop.crop} needs ${crop.moistureRange[0]}–${crop.moistureRange[1]}%. Increase irrigation.`);
        else warnings.push(`Moisture ${sensorValues.moisture}% is excessive. Improve drainage for ${crop.crop}.`);
      }

      // Temperature score
      const tempScore = rangeScore(sensorValues.temperature, crop.tempRange[0], crop.tempRange[1]);
      score += tempScore;
      factors++;
      if (tempScore < 50) {
        if (sensorValues.temperature < crop.tempRange[0]) warnings.push(`Temperature ${sensorValues.temperature}°C too cold for ${crop.crop} (needs ${crop.tempRange[0]}–${crop.tempRange[1]}°C).`);
        else warnings.push(`Temperature ${sensorValues.temperature}°C too hot. Use mulching or shade nets.`);
      }

      // Soil type match
      if (farmerInputs.soilType) {
        const match = crop.soilTypes.includes(farmerInputs.soilType);
        score += match ? 100 : 20;
        factors++;
        if (!match) warnings.push(`${farmerInputs.soilType} soil is not ideal for ${crop.crop}. Best in: ${crop.soilTypes.join(", ")}.`);
        else recommendations.push(`${farmerInputs.soilType} soil is well-suited for ${crop.crop}.`);
      }

      // Season match
      if (farmerInputs.season) {
        const match = crop.seasons.includes(farmerInputs.season);
        score += match ? 100 : 10;
        factors++;
        if (!match) warnings.push(`${crop.crop} is not typically grown in ${farmerInputs.season}. Best season: ${crop.seasons.join(", ")}.`);
        else recommendations.push(`${farmerInputs.season} is the right season for ${crop.crop}.`);
      }

      // Irrigation match
      if (farmerInputs.irrigation) {
        const match = crop.irrigationMethods.includes(farmerInputs.irrigation);
        score += match ? 100 : 40;
        factors++;
        if (!match) recommendations.push(`Consider ${crop.irrigationMethods.join(" or ")} irrigation instead of ${farmerInputs.irrigation} for better results.`);
      }

      // If user selected a specific crop, boost it
      if (farmerInputs.crop && crop.crop.toLowerCase().includes(farmerInputs.crop.toLowerCase())) {
        recommendations.unshift(`You selected ${farmerInputs.crop} — here's the detailed analysis for your conditions.`);
      }

      const suitabilityScore = Math.round(score / factors);

      return {
        ...crop,
        suitabilityScore,
        recommendations,
        warnings,
      };
    })
    .sort((a, b) => b.suitabilityScore - a.suitabilityScore);
}
