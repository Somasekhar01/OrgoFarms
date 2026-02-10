import { useMemo } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { motion } from "framer-motion";
import { SensorValues } from "@/hooks/useSensorState";

interface Props {
  values: SensorValues;
}

const SoilTrendsChart = ({ values }: Props) => {
  const data = useMemo(() => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days.map((day, i) => {
      // Generate variation around the current manual values
      const offset = (i - 3) * 0.05;
      const noise = () => (Math.sin(i * 2.1) * 0.3 + Math.cos(i * 1.7) * 0.2);
      return {
        day,
        pH: +(values.ph + offset + noise()).toFixed(1),
        moisture: +(values.moisture + (i - 3) * 1.2 + noise() * 3).toFixed(0),
        temperature: +(values.temperature + (Math.sin(i) * 1.5)).toFixed(1),
      };
    });
  }, [values]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="rounded-lg border border-border bg-card p-6 shadow-card"
    >
      <h3 className="text-lg font-display font-bold text-foreground mb-1">Soil Health Trends</h3>
      <p className="text-sm text-muted-foreground mb-6">7-day sensor readings based on current values</p>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPh" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(152, 45%, 28%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(152, 45%, 28%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(200, 60%, 45%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(200, 60%, 45%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(38, 70%, 55%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(38, 70%, 55%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 85%)" />
          <XAxis dataKey="day" stroke="hsl(150, 10%, 45%)" fontSize={12} />
          <YAxis stroke="hsl(150, 10%, 45%)" fontSize={12} />
          <Tooltip contentStyle={{ backgroundColor: "hsl(40, 30%, 97%)", border: "1px solid hsl(40, 15%, 85%)", borderRadius: "8px", fontSize: "12px" }} />
          <Legend />
          <Area type="monotone" dataKey="pH" stroke="hsl(152, 45%, 28%)" fill="url(#colorPh)" strokeWidth={2} />
          <Area type="monotone" dataKey="moisture" stroke="hsl(200, 60%, 45%)" fill="url(#colorMoisture)" strokeWidth={2} />
          <Area type="monotone" dataKey="temperature" stroke="hsl(38, 70%, 55%)" fill="url(#colorTemp)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default SoilTrendsChart;
