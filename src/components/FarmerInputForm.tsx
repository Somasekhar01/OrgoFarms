import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { FarmerInputs } from "@/lib/cropAdvisory";

const soilTypes = ["Clay", "Sandy", "Loam", "Black", "Red", "Alluvial"];
const crops = ["Rice", "Maize", "Cotton", "Wheat", "Sugarcane", "Soybean"];
const seasons = ["Kharif (Monsoon)", "Rabi (Winter)", "Zaid (Summer)"];
const irrigations = ["Drip", "Sprinkler", "Flood", "Furrow", "Rainfed"];

interface Props {
  farmerInputs: FarmerInputs;
  onUpdate: (inputs: FarmerInputs) => void;
}

const FarmerInputForm = ({ farmerInputs, onUpdate }: Props) => {
  const handleChange = (key: keyof FarmerInputs, value: string) => {
    onUpdate({ ...farmerInputs, [key]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!farmerInputs.soilType || !farmerInputs.crop || !farmerInputs.season) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Farm data applied! Advisory panel updated with recommendations.");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="rounded-lg border border-border bg-card p-6 shadow-card"
    >
      <h3 className="text-lg font-display font-bold text-foreground mb-1">Farmer Input</h3>
      <p className="text-sm text-muted-foreground mb-5">Enter your field details — advisory updates live</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Soil Type *</label>
            <select
              value={farmerInputs.soilType}
              onChange={(e) => handleChange("soilType", e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Select soil type</option>
              {soilTypes.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Crop *</label>
            <select
              value={farmerInputs.crop}
              onChange={(e) => handleChange("crop", e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Select crop</option>
              {crops.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Season *</label>
            <select
              value={farmerInputs.season}
              onChange={(e) => handleChange("season", e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Select season</option>
              {seasons.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Irrigation Method</label>
            <select
              value={farmerInputs.irrigation}
              onChange={(e) => handleChange("irrigation", e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Select method</option>
              {irrigations.map((i) => <option key={i} value={i}>{i}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Field Size (acres)</label>
          <input
            type="number"
            value={farmerInputs.fieldSize}
            onChange={(e) => handleChange("fieldSize", e.target.value)}
            placeholder="e.g. 2.5"
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            min="0" max="10000" step="0.1"
          />
        </div>
        <Button type="submit" className="w-full gradient-earth text-primary-foreground hover:opacity-90 transition-opacity">
          Apply & Get Advisory
        </Button>
      </form>
    </motion.div>
  );
};

export default FarmerInputForm;
