import { motion } from "framer-motion";
import { Wifi, WifiOff, Battery, MapPin, Cpu, Signal } from "lucide-react";

interface DeviceInfo {
  id: string;
  location: string;
  status: "online" | "offline";
  battery: number;
  signal: number;
  lastSync: string;
}

const devices: DeviceInfo[] = [
  { id: "ESP-042", location: "Field A – North Block", status: "online", battery: 85, signal: 4, lastSync: "2 min ago" },
  { id: "ESP-078", location: "Field B – South Block", status: "online", battery: 62, signal: 3, lastSync: "8 min ago" },
  { id: "ESP-103", location: "Field C – Terrace", status: "offline", battery: 12, signal: 0, lastSync: "3 hours ago" },
];

const DeviceStatusPanel = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.5 }}
      className="rounded-lg border border-border bg-card p-6 shadow-card"
    >
      <div className="flex items-center gap-2 mb-1">
        <Cpu className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-display font-bold text-foreground">Device Status</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-5">IoT sensor network overview</p>

      <div className="space-y-3">
        {devices.map((device) => (
          <div key={device.id} className="flex items-center gap-4 p-3 rounded-md border border-border bg-background">
            <div className={`p-2 rounded-md ${device.status === "online" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
              {device.status === "online" ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground">{device.id}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${device.status === "online" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                  {device.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                <MapPin className="h-3 w-3" /> {device.location}
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Battery className="h-3.5 w-3.5" /> {device.battery}%
              </span>
              <span className="flex items-center gap-1">
                <Signal className="h-3.5 w-3.5" /> {device.signal}/5
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default DeviceStatusPanel;
