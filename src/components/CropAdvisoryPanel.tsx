import { useMemo } from "react";
import { motion } from "framer-motion";
import { Sprout, Droplets, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";
import { SensorValues } from "@/hooks/useSensorState";
import { FarmerInputs, getRecommendations } from "@/lib/cropAdvisory";

interface Props {
  sensorValues: SensorValues;
  farmerInputs: FarmerInputs;
}

const scoreColor = (score: number) => {
  if (score >= 75) return "text-success bg-success/10";
  if (score >= 50) return "text-warning bg-warning/10";
  return "text-destructive bg-destructive/10";
};

const scoreLabel = (score: number) => {
  if (score >= 75) return "Highly Suitable";
  if (score >= 50) return "Moderate";
  return "Not Recommended";
};

const CropAdvisoryPanel = ({ sensorValues, farmerInputs }: Props) => {
  const recommendations = useMemo(
    () => getRecommendations(sensorValues, farmerInputs),
    [sensorValues, farmerInputs]
  );

  // Show top 4 crops
  const topCrops = recommendations.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="rounded-lg border border-border bg-card p-6 shadow-card"
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-lg font-display font-bold text-foreground">Crop Advisory Engine</h3>
        <TrendingUp className="h-5 w-5 text-primary" />
      </div>
      <p className="text-sm text-muted-foreground mb-5">
        Ranked by suitability to your soil (pH {sensorValues.ph}, {sensorValues.moisture}% moisture, {sensorValues.temperature}°C)
        {farmerInputs.soilType && ` • ${farmerInputs.soilType} soil`}
        {farmerInputs.season && ` • ${farmerInputs.season}`}
      </p>

      <div className="space-y-4">
        {topCrops.map((crop, i) => (
          <motion.div
            key={crop.crop}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i }}
            className="rounded-md border border-border bg-background p-4"
          >
            {/* Header with score */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-md bg-primary/10 text-primary">
                  <Sprout className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{crop.crop}</h4>
                  <p className="text-xs text-muted-foreground">Best in: {crop.soilTypes.join(", ")}</p>
                </div>
              </div>
              <div className={`px-2.5 py-1 rounded-full text-xs font-bold ${scoreColor(crop.suitabilityScore)}`}>
                {crop.suitabilityScore}% – {scoreLabel(crop.suitabilityScore)}
              </div>
            </div>

            {/* Score bar */}
            <div className="w-full h-2 rounded-full bg-muted mb-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${crop.suitabilityScore}%` }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className={`h-full rounded-full ${
                  crop.suitabilityScore >= 75 ? "bg-success" : crop.suitabilityScore >= 50 ? "bg-warning" : "bg-destructive"
                }`}
              />
            </div>

            {/* Warnings */}
            {crop.warnings.length > 0 && (
              <div className="space-y-1 mb-2">
                {crop.warnings.map((w, wi) => (
                  <p key={wi} className="text-xs text-destructive flex items-start gap-1.5">
                    <AlertTriangle className="h-3 w-3 mt-0.5 shrink-0" />
                    {w}
                  </p>
                ))}
              </div>
            )}

            {/* Recommendations */}
            {crop.recommendations.length > 0 && (
              <div className="space-y-1 mb-3">
                {crop.recommendations.map((r, ri) => (
                  <p key={ri} className="text-xs text-success flex items-start gap-1.5">
                    <CheckCircle className="h-3 w-3 mt-0.5 shrink-0" />
                    {r}
                  </p>
                ))}
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{crop.npk}</span>
              <span className="px-2.5 py-1 rounded-full bg-info/10 text-info font-medium flex items-center gap-1">
                <Droplets className="h-3 w-3" />
                {crop.waterNeed}
              </span>
              <span className="px-2 py-1 rounded-full bg-muted text-muted-foreground font-medium">
                pH {crop.phRange[0]}–{crop.phRange[1]}
              </span>
              <span className="px-2 py-1 rounded-full bg-muted text-muted-foreground font-medium">
                {crop.tempRange[0]}–{crop.tempRange[1]}°C
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CropAdvisoryPanel;
