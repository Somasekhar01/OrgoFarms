import { useState } from "react";
import { motion } from "framer-motion";
import { Leaf, Satellite, Shield, Zap } from "lucide-react";
import heroFarm from "@/assets/hero-farm.jpg";
import { useSensorState } from "@/hooks/useSensorState";
import { FarmerInputs } from "@/lib/cropAdvisory";
import SensorCards from "@/components/SensorCards";
import SoilTrendsChart from "@/components/SoilTrendsChart";
import NutrientChart from "@/components/NutrientChart";
import CropAdvisoryPanel from "@/components/CropAdvisoryPanel";
import FarmerInputForm from "@/components/FarmerInputForm";
import AlertsPanel from "@/components/AlertsPanel";
import DeviceStatusPanel from "@/components/DeviceStatusPanel";

const features = [
  { icon: <Satellite className="h-6 w-6" />, title: "IoT Sensors", desc: "ESP32-powered probes with GPS tagging", link: "#devices" },
  { icon: <Zap className="h-6 w-6" />, title: "Solar Powered", desc: "Off-grid operation with solar charging", link: "#devices" },
  { icon: <Shield className="h-6 w-6" />, title: "Secure Data", desc: "Encrypted API with cloud backups", link: "#alerts" },
  { icon: <Leaf className="h-6 w-6" />, title: "AI Advisory", desc: "Smart crop recommendations", link: "#advisory" },
];

const Index = () => {
  const { values, updateValue, selectedMonth, setSelectedMonth } = useSensorState();
  const [farmerInputs, setFarmerInputs] = useState<FarmerInputs>({
    soilType: "", crop: "", season: "", irrigation: "", fieldSize: "",
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md gradient-earth">
              <Leaf className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold text-foreground">AgriSoil</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#dashboard" className="hover:text-foreground transition-colors">Dashboard</a>
            <a href="#advisory" className="hover:text-foreground transition-colors">Advisory</a>
            <a href="#devices" className="hover:text-foreground transition-colors">Devices</a>
            <a href="#alerts" className="hover:text-foreground transition-colors">Alerts</a>
          </div>
          <div className="text-xs text-muted-foreground">
            <span className="px-2.5 py-1 rounded-full bg-success/10 text-success font-medium">● System Online</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroFarm} alt="Agricultural farmland at sunset" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative container mx-auto px-4 py-20 md:py-28 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl text-center"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground leading-tight mb-4">
              Smart Soil Health Analyzer
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 font-body">
              IoT-powered precision farming with real-time soil analysis, AI-driven crop advisory, 
              and GSM connectivity — built for every farmer.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {features.map((f, i) => (
                <motion.a
                  href={f.link}
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="rounded-lg bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 p-3 text-center cursor-pointer hover:bg-primary-foreground/20 transition-colors"
                >
                  <div className="text-primary-foreground/90 flex justify-center mb-1.5">{f.icon}</div>
                  <p className="text-xs font-semibold text-primary-foreground">{f.title}</p>
                  <p className="text-[10px] text-primary-foreground/70 mt-0.5">{f.desc}</p>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dashboard Section */}
      <section id="dashboard" className="container mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-1">Live Sensor Dashboard</h2>
          <p className="text-sm text-muted-foreground mb-6">Adjust values manually — charts update in real-time</p>
        </motion.div>
        <SensorCards
          values={values}
          onUpdate={updateValue}
          selectedMonth={selectedMonth}
          onMonthChange={setSelectedMonth}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <SoilTrendsChart values={values} />
          <NutrientChart values={values} />
        </div>
      </section>

      {/* Advisory & Input Section */}
      <section id="advisory" className="gradient-soil">
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-2xl font-display font-bold text-foreground mb-1 text-center">Crop Advisory & Input</h2>
          <p className="text-sm text-muted-foreground mb-6 text-center">Personalized recommendations powered by soil data & AI</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CropAdvisoryPanel sensorValues={values} farmerInputs={farmerInputs} />
            <FarmerInputForm farmerInputs={farmerInputs} onUpdate={setFarmerInputs} />
          </div>
        </div>
      </section>

      {/* Devices & Alerts */}
      <section id="devices" className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-display font-bold text-foreground mb-1 text-center">Infrastructure & Alerts</h2>
        <p className="text-sm text-muted-foreground mb-6 text-center">Monitor device health, connectivity, and system notifications</p>
        <div id="alerts" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DeviceStatusPanel />
          <AlertsPanel />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md gradient-earth">
                <Leaf className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-display text-sm font-bold text-foreground">AgriSoil Analyzer</span>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              Smart Agriculture • IoT Soil Analysis • ESP32 Microcontroller • GSM Communication • Solar Powered • Precision Farming
            </p>
            <p className="text-xs text-muted-foreground">IP65 Rated • Eco-Friendly</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
