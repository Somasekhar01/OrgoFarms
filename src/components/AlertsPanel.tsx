import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Info, Bell } from "lucide-react";

interface Alert {
  type: "success" | "warning" | "info";
  title: string;
  message: string;
  time: string;
}

const alerts: Alert[] = [
  {
    type: "warning",
    title: "High Temperature Alert",
    message: "Soil temperature exceeds 30°C. Consider mulching to reduce heat stress.",
    time: "12 min ago",
  },
  {
    type: "success",
    title: "pH Calibration Complete",
    message: "Sensor S-042 recalibrated successfully. Readings are within ±0.1 tolerance.",
    time: "1 hour ago",
  },
  {
    type: "info",
    title: "Firmware Update Available",
    message: "ESP32 module v2.4.1 is available. Schedule update during low-usage hours.",
    time: "3 hours ago",
  },
  {
    type: "success",
    title: "Data Sync Complete",
    message: "All offline buffered readings (38 records) synced to cloud successfully.",
    time: "5 hours ago",
  },
];

const alertStyles = {
  success: { icon: <CheckCircle className="h-5 w-5" />, cls: "text-success bg-success/10 border-success/20" },
  warning: { icon: <AlertTriangle className="h-5 w-5" />, cls: "text-warning bg-warning/10 border-warning/20" },
  info: { icon: <Info className="h-5 w-5" />, cls: "text-info bg-info/10 border-info/20" },
};

const AlertsPanel = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="rounded-lg border border-border bg-card p-6 shadow-card"
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-display font-bold text-foreground">Alerts & Notifications</h3>
          <p className="text-sm text-muted-foreground">Real-time device and sensor updates</p>
        </div>
        <div className="p-2 rounded-full bg-accent/20 text-accent">
          <Bell className="h-5 w-5" />
        </div>
      </div>
      <div className="space-y-3">
        {alerts.map((alert, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + i * 0.08 }}
            className={`flex items-start gap-3 p-3 rounded-md border ${alertStyles[alert.type].cls}`}
          >
            <div className="mt-0.5">{alertStyles[alert.type].icon}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">{alert.title}</h4>
                <span className="text-xs opacity-70 shrink-0 ml-2">{alert.time}</span>
              </div>
              <p className="text-xs mt-0.5 opacity-80">{alert.message}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default AlertsPanel;
