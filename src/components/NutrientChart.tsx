import { useMemo } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { SensorValues } from "@/hooks/useSensorState";

interface Props {
  values: SensorValues;
}

const NutrientChart = ({ values }: Props) => {
  // Derive nutrient levels from sensor values: pH and moisture affect nutrient availability
  const npkData = useMemo(() => {
    const phFactor = values.ph >= 5.5 && values.ph <= 7.5 ? 1 : values.ph < 5.5 ? 0.6 : 0.7;
    const moistureFactor = values.moisture >= 30 && values.moisture <= 60 ? 1 : values.moisture < 30 ? 0.5 : 0.8;
    const base = (phFactor + moistureFactor) / 2;

    return [
      { nutrient: "Nitrogen (N)", value: +(85 * base).toFixed(0), color: "hsl(152, 45%, 28%)" },
      { nutrient: "Phosphorus (P)", value: +(42 * phFactor).toFixed(0), color: "hsl(38, 70%, 55%)" },
      { nutrient: "Potassium (K)", value: +(68 * base).toFixed(0), color: "hsl(200, 60%, 45%)" },
      { nutrient: "Organic Carbon", value: +(0.6 * moistureFactor * 100).toFixed(0), color: "hsl(30, 50%, 40%)" },
      { nutrient: "Zinc", value: +(1.2 * phFactor * 100).toFixed(0) / 100, color: "hsl(280, 40%, 50%)" },
      { nutrient: "Iron", value: +(5.8 * (2 - phFactor)).toFixed(1), color: "hsl(0, 50%, 45%)" },
    ];
  }, [values]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.5 }}
      className="rounded-lg border border-border bg-card p-6 shadow-card"
    >
      <h3 className="text-lg font-display font-bold text-foreground mb-1">Nutrient Analysis (NPK+)</h3>
      <p className="text-sm text-muted-foreground mb-6">Levels derived from current pH & moisture readings</p>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={npkData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 85%)" />
          <XAxis type="number" stroke="hsl(150, 10%, 45%)" fontSize={12} />
          <YAxis dataKey="nutrient" type="category" stroke="hsl(150, 10%, 45%)" fontSize={11} width={110} />
          <Tooltip contentStyle={{ backgroundColor: "hsl(40, 30%, 97%)", border: "1px solid hsl(40, 15%, 85%)", borderRadius: "8px", fontSize: "12px" }} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={20}>
            {npkData.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default NutrientChart;
