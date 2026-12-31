/**
 * Returns semantic color tone for battery percentage.
 * @param {number} battery
 * @returns {'critical' | 'warning' | 'healthy'}
 */
export function getBatteryTone(battery) {
  if (battery < 20) return "critical";
  if (battery < 60) return "warning";
  return "healthy";
}

/**
 * Returns semantic thermal tone for rover core temperature in Celsius.
 * @param {number} temperature
 * @returns {'hot' | 'warm' | 'normal'}
 */
export function getTemperatureTone(temperature) {
  if (temperature > 35) return "hot";
  if (temperature >= 34) return "warm";
  return "normal";
}

/**
 * Maps a rover status label to a badge style token.
 * @param {string} status
 * @returns {'online' | 'charging' | 'idle' | 'offline'}
 */
export function getStatusTone(status) {
  const normalized = status.toLowerCase();
  if (normalized === "online") return "online";
  if (normalized === "charging") return "charging";
  if (normalized === "idle") return "idle";
  return "offline";
}

/**
 * Computes active fleet alerts using the KPI alert thresholds
 * (battery < 20% or temperature > 35°C).
 * @param {Array} rovers
 * @returns {Array}
 */
export function getRoverAlerts(rovers) {
  const alerts = [];

  for (const rover of rovers) {
    if (rover.battery < 20) {
      alerts.push({
        id: `${rover.id}-battery`,
        roverId: rover.id,
        zone: rover.zone,
        type: "battery",
        severity: "critical",
        title: "Critical Low Battery",
        detail: `Battery dropped to ${rover.battery.toFixed(1)}% in ${rover.zone}.`,
      });
    }

    if (rover.temperature > 35) {
      alerts.push({
        id: `${rover.id}-temp`,
        roverId: rover.id,
        zone: rover.zone,
        type: "temperature",
        severity: "warning",
        title: "Thermal Threshold Exceeded",
        detail: `Core temperature at ${rover.temperature.toFixed(1)}°C (limit 35°C).`,
      });
    }
  }

  return alerts;
}
