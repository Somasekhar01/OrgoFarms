import { useState, useCallback } from "react";

export interface SensorValues {
  ph: number;
  moisture: number;
  temperature: number;
  conductivity: number;
}

const defaults: SensorValues = {
  ph: 6.8,
  moisture: 42,
  temperature: 28,
  conductivity: 1.2,
};

export const useSensorState = () => {
  const [values, setValues] = useState<SensorValues>(defaults);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  const updateValue = useCallback((key: keyof SensorValues, val: number) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  }, []);

  return { values, updateValue, selectedMonth, setSelectedMonth };
};
