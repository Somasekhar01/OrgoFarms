import { Droplets, Thermometer, Leaf, Zap, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { SensorValues } from "@/hooks/useSensorState";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

interface SensorConfig {
  key: keyof SensorValues;
  label: string;
  unit: string;
  icon: React.ReactNode;
  min: number;
  max: number;
  step: number;
  getStatus: (v: number) => "good" | "warning" | "critical";
  getDescription: (v: number) => string;
}

const sensorConfigs: SensorConfig[] = [
  {
    key: "ph", label: "Soil pH", unit: "pH", icon: <Leaf className="h-6 w-6" />,
    min: 0, max: 14, step: 0.1,
    getStatus: (v) => (v >= 5.5 && v <= 7.5 ? "good" : v >= 4.5 && v <= 8.5 ? "warning" : "critical"),
    getDescription: (v) => v >= 5.5 && v <= 7.5 ? "Optimal range for most crops" : v < 5.5 ? "Too acidic – liming recommended" : "Too alkaline – add sulfur",
  },
  {
    key: "moisture", label: "Moisture", unit: "%", icon: <Droplets className="h-6 w-6" />,
    min: 0, max: 100, step: 1,
    getStatus: (v) => (v >= 30 && v <= 60 ? "good" : v >= 15 && v <= 80 ? "warning" : "critical"),
    getDescription: (v) => v >= 30 && v <= 60 ? "Adequate water content" : v < 30 ? "Dry – irrigation needed" : "Waterlogged – improve drainage",
  },
  {
    key: "temperature", label: "Temperature", unit: "°C", icon: <Thermometer className="h-6 w-6" />,
    min: -10, max: 60, step: 0.5,
    getStatus: (v) => (v >= 15 && v <= 30 ? "good" : v >= 5 && v <= 40 ? "warning" : "critical"),
    getDescription: (v) => v >= 15 && v <= 30 ? "Ideal soil temperature" : v < 15 ? "Too cold for most crops" : "Heat stress risk – mulch recommended",
  },
  {
    key: "conductivity", label: "Conductivity", unit: "dS/m", icon: <Zap className="h-6 w-6" />,
    min: 0, max: 10, step: 0.1,
    getStatus: (v) => (v <= 2 ? "good" : v <= 4 ? "warning" : "critical"),
    getDescription: (v) => v <= 2 ? "Normal salinity level" : v <= 4 ? "Moderate salinity – monitor crops" : "High salinity – leaching required",
  },
];

const statusColors = {
  good: "bg-success/10 text-success border-success/20",
  warning: "bg-warning/10 text-warning border-warning/20",
  critical: "bg-destructive/10 text-destructive border-destructive/20",
};
const statusDot = {
  good: "bg-success",
  warning: "bg-warning",
  critical: "bg-destructive",
};

interface Props {
  values: SensorValues;
  onUpdate: (key: keyof SensorValues, val: number) => void;
  selectedMonth: number;
  onMonthChange: (m: number) => void;
}

const SensorCards = ({ values, onUpdate, selectedMonth, onMonthChange }: Props) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 shadow-card">
        <Calendar className="h-5 w-5 text-primary shrink-0" />
        <label className="text-sm font-medium text-foreground shrink-0">Reading Month:</label>
        <select
          value={selectedMonth}
          onChange={(e) => onMonthChange(Number(e.target.value))}
          className="rounded-md border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {months.map((m, i) => (
            <option key={m} value={i}>{m}</option>
          ))}
        </select>
        <span className="text-xs text-muted-foreground ml-auto hidden sm:block">
          Data for {months[selectedMonth]} {new Date().getFullYear()}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {sensorConfigs.map((sensor, i) => {
          const val = values[sensor.key];
          const status = sensor.getStatus(val);
          const description = sensor.getDescription(val);

          return (
            <motion.div
              key={sensor.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="rounded-lg border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-md ${statusColors[status]}`}>{sensor.icon}</div>
                <div className="flex items-center gap-1.5">
                  <div className={`h-2 w-2 rounded-full ${statusDot[status]} animate-pulse-gentle`} />
                  <span className="text-xs font-medium text-muted-foreground capitalize">{status}</span>
                </div>
              </div>
              <div className="mt-2">
                <p className="text-sm font-medium text-muted-foreground">{sensor.label}</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  {val}<span className="text-base font-normal text-muted-foreground ml-1">{sensor.unit}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1.5 mb-3">{description}</p>
                <div className="space-y-1.5">
                  <input
                    type="range" min={sensor.min} max={sensor.max} step={sensor.step} value={val}
                    onChange={(e) => onUpdate(sensor.key, parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-primary bg-muted"
                  />
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number" min={sensor.min} max={sensor.max} step={sensor.step} value={val}
                      onChange={(e) => {
                        const v = parseFloat(e.target.value);
                        if (!isNaN(v) && v >= sensor.min && v <= sensor.max) onUpdate(sensor.key, v);
                      }}
                      className="w-full rounded-md border border-input bg-background px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                    <span className="text-[10px] text-muted-foreground shrink-0">{sensor.min}–{sensor.max}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SensorCards;
